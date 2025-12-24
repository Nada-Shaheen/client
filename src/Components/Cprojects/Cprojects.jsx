// import React from 'react'

import axios from "axios"
import { useContext, useState } from "react"
import toast, { Toaster } from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "react-query"
import { UserContext } from "../../Context/UserContext";
import { useFormik } from "formik";
import * as Yup from 'yup'

export default function Cprojects() {
  let { userToken } = useContext(UserContext);
  let [selectedCat, setSelectedCat] = useState(null)
  let [editedProject, setEditedProject] = useState(null)
  const [previewImages, setPreviewImages] = useState([]);
  const [updatePreviewImages, setUpdatePreviewImages] = useState([]);

  let queryClient = useQueryClient();
  //get Category
  function fetchCategory() {
    return axios.get(`http://localhost:3000/api/v1/categories/`)
  }
  let { data: categories } = useQuery(`fetchCategory`, fetchCategory)
  // console.log(categories.data);


  //get projects
  function fetchProjects() {
    return axios.get(`http://localhost:3000/api/v1/projects/`)
  }
  let { data: projects } = useQuery(`fetchProjects`, fetchProjects)
  // console.log(projects?.data.Projects);

  //delete Project 
  let deleteProject = useMutation({
    mutationFn: (id) => {
      axios.delete(`http://localhost:3000/api/v1/projects/${id}`, {
        headers: { Authorization: `Bearer ${userToken}` },
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["fetchProjects"]);
      toast.success("Project deleted Successfully")
    },
    onError: (err) => {
      toast.error(err)
    }
  })
  //Specific category and project
  let filterCategory = (id) => {
    let catFilter = categories?.data.filter((category) => category.category === id);
    return catFilter
  }
  let filterProjects = (id) => {
    let projFilter = projects?.data.Projects.filter((proj) => proj.category === id);
    return projFilter
  }

  //Add Category
  let addProject = useMutation({
    mutationFn: (projectData) => {
      return axios.post(
        `http://localhost:3000/api/v1/projects`,
        projectData,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
            "Content-Type": "multipart/form-data"
          },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["fetchProjects"]);
      toast.success("Project Added Successfully");
      addFormik.resetForm();
      setPreviewImages([]);
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to add project");
      console.log(err.response.data);
    },
  });

  let validation = Yup.object({
    title: Yup.string().min(3, 'minimum length is 3').required(),
    description: Yup.string().required(),
    price: Yup.number().min(1, "لا يمكن أن يكون السعر أقل من 1").max(999999, "لا يمكن أن يكون السعر أكثر من 999999").required(),
    category: Yup.string().required(),
    mainImage: Yup.mixed().required(),
    images: Yup.mixed().required(),

  })
  let addFormik = useFormik({
    initialValues: {
      title: "",
      description: "",
      price: "",
      category: "",
      mainImage: "",
      images: [],
    },
    validationSchema: validation,
    onSubmit: (values) => {
      const formData = new FormData();

      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("category", values.category);
      formData.append("price", Number(values.price));


      if (values.mainImage) {
        formData.append("mainImage", values.mainImage);
      }

      values.images.forEach((img) => formData.append("images", img));

      addProject.mutate(formData);
    },
  })
  const handleMultipleImages = (e) => {
    const files = Array.from(e.target.files);
    addFormik.setFieldValue("images", files);

    // Preview
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  //update project data
  const updateProject = useMutation({
    mutationFn: ({ id, updatedData }) => {
      return axios.put(
        `http://localhost:3000/api/v1/projects/${id}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["fetchProjects"]);
      toast.success("Project Updated Successfully");
      updateFormik.resetForm();
      setUpdatePreviewImages([]);
      setEditedProject(null);
      document.getElementById("my_modal_3").close();
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to update project");
      console.log(err.response?.data);
    },
  });


  let updateFormik = useFormik({
    initialValues: {
      title: "",
      description: "",
      price: "",
      category: "",
      mainImage: "",
      images: [],
    },
    validationSchema: validation,
    onSubmit: (values) => {
      const formData = new FormData();

      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("category", values.category);
      formData.append("price", Number(values.price));

      if (values.mainImage) {
        formData.append("mainImage", values.mainImage);
      }

      values.images.forEach((img) => formData.append("images", img));

      updateProject.mutate({ id: editedProject, updatedData: formData });
    },

  })
  const handleUpdateImages = (e) => {
    const files = Array.from(e.target.files);
    updateFormik.setFieldValue("images", files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setUpdatePreviewImages(previews);
  };
  return (
    <div className=" w-[100%] pb-10 ">
      <div className="mb-16 ">
        <p className="text-main_brown font-bold text-3xl mb-10">إضافة مشروع جديد </p>
        <form onSubmit={addFormik.handleSubmit}>
          <div className="flex justify-between flex-wrap">
            <div className=" w-[100%] md:w-[30%] mb-[10px] flex justify-between items-center">
              <label htmlFor="title">إسم المشروع</label>
              <input name="title" value={addFormik.values.title} onChange={addFormik.handleChange} onBlur={addFormik.handleBlur} type="text" id="name" className="w-[65%] md:w-[70%] mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm" />
            </div>
            <div className="w-[100%] md:w-[30%] flex justify-between items-center">
              <label htmlFor="category">القسم</label>
              <select
                className="w-[65%] md:w-[70%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm"
                name="category"
                value={addFormik.values.category}
                onChange={addFormik.handleChange}
                onBlur={addFormik.handleBlur}>
                <option value="" disabled >القسم</option>
                {
                  categories?.data.filter((cat) => cat.category)
                    .map((category) => <option value={category._id} key={category._id}>
                      {category.name}
                    </option>)
                }
              </select>
            </div>
            <div className=" w-[100%] md:w-[30%] mb-[10px] flex justify-between items-center">
              <label htmlFor="title"> السعر</label>
              <input name="price" value={addFormik.values.price} onChange={addFormik.handleChange} onBlur={addFormik.handleBlur} type="text" id="name" className="w-[65%] md:w-[70%] mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm" />
            </div>
            <div className=" w-[100%] flex flex-col mb-3">
              <label htmlFor="description" className="mb-3">وصف المشروع</label>
              <textarea className="bg-transparent h-32 p-2 rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm"
                name="description" value={addFormik.values.description} onChange={addFormik.handleChange} onBlur={addFormik.handleBlur} id=""></textarea>
            </div>
            <div className="bg-new cursor-pointer w-[100%] min-h-[130px]  md:min-h-[150px] rounded-xl flex flex-col justify-center items-center">
              <label htmlFor="imgs" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] flex flex-col justify-between h-[60%]">
                <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
                البوم صور المشروع
              </label>
              <input id="imgs" type="file" name="images" multiple accept="image/*" hidden onChange={handleMultipleImages} />
              {previewImages.length > 0 && (
                <div className="flex flex-wrap justify-between md:justify-start w-[100%] h-auto ">
                  {previewImages.map((src, i) => (
                    <img key={i} src={src} alt="preview" className="mt-2 md:mr-4 w-[100px] h-[100px] md:w-[150px] md:h-[150px] rounded-[8px] object-cover" />
                  ))}
                </div>
              )}
            </div>
            <div className="bg-new mt-3 cursor-pointer w-[100%] h-[130px] md:w-[50%]  md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
              <label htmlFor="img" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] flex flex-col justify-between h-[60%]">
                <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
                {addFormik.values.mainImage ? addFormik.values.mainImage.name : "أضف صورة المشروع"}</label>
              <input type="file" name="mainImage"
                onChange={(event) => {
                  addFormik.setFieldValue("mainImage", event.currentTarget.files[0]);
                }} onBlur={addFormik.handleBlur} id="img" className="hidden" />
            </div>
            <button className="w-[120px] h-[50px] rounded-md bg-green mt-5 text-white text-lg" type="submit">إضافة المشروع</button>
          </div>
        </form>
      </div>
      <div>
        <p className="text-main_brown font-bold text-3xl mb-10">المشاريع</p>

        <div className=" flex justify-between items-start flex-wrap">
          {
            categories?.data.filter((cat) => !cat.category)
              .map((category) => {
                return <button className={` w-[48%] text-[15px] font-bold  border-2 border-main_brown mb-1 py-2 px-2 rounded-lg
                    ${selectedCat === category._id ? "bg-main_brown text-bage" : "bg-bage text-main_brown"}`}
                  onClick={() => setSelectedCat(category._id)}
                  key={category._id}>{category.name}</button>
              })
          }
        </div>
        <div className="bg-new ">
          {
            filterCategory(selectedCat)?.map((cat) => {
              return <div className="py-5 border-t-2 border-clients_brown rounded-t-md " key={cat._id}>
                <p className="text-main_brown text-lg font-bold mb-3">{cat.name}</p>
                {filterProjects(cat._id)?.length > 0 ? (
                  filterProjects(cat._id)?.map((project, ind) => {
                    return <div className="pr-5 py-2 flex justify-between rounded-t-md border-t-2 border-bage" key={project._id}>
                      <p>{`${(ind + 1).toLocaleString('ar-EG')}- ${project.title}`}</p>
                      <div className="flex">
                        <button className="group w-[60px] h-[30px] rounded-md hover:bg-green transition-all duration-300 "
                          onClick={() => {
                            setEditedProject(project._id);
                            updateFormik.setValues({
                              title: project.title,
                              description: project.description,
                              price: project.price,
                              category: project.category,
                              mainImage: project.mainImage,
                              images: [],
                            });
                            setUpdatePreviewImages([]);
                            document.getElementById("my_modal_3").showModal();
                          }}>
                          <i className="fa-solid fa-pen-to-square text-green text-lg group-hover:text-white"></i>
                        </button>
                        <button
                          onClick={() => deleteProject.mutate(project._id)}
                          className="group w-[60px] h-[30px] rounded-md hover:bg-red-700 transition-all duration-300">
                          <i className="fa-solid fa-trash text-red-700 text-lg group-hover:text-white"></i>
                        </button>
                      </div>
                    </div>
                  })
                ) : (
                  <p className="text-center font-bold text-deep_red"> لا توجد مشاريع حاليا </p>
                )
                }

              </div>

            })
          }
        </div>
      </div>


      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <p className="text-xl mt-5">تعديل المشروع </p>
          <form onSubmit={updateFormik.handleSubmit} className=" flex flex-wrap justify-between mt-4" action="">
            <div className=" w-[100%] md:w-[45%] mb-[10px] flex justify-between items-center">
              <label htmlFor="title">إسم المشروع</label>
              <input name="title" value={updateFormik.values.title} onChange={updateFormik.handleChange} onBlur={updateFormik.handleBlur} type="text" id="name" className="w-[65%] md:w-[70%] mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm" />
            </div>
            <div className="w-[100%] md:w-[45%] flex justify-between items-center">
              <label htmlFor="category">القسم</label>
              <select
                className="w-[65%] md:w-[70%] mb-3 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm"
                name="category"
                value={updateFormik.values.category}
                onChange={updateFormik.handleChange}
                onBlur={updateFormik.handleBlur}>
                <option value="" disabled >القسم</option>
                {
                  categories?.data.filter((cat) => cat.category)
                    .map((category) => <option value={category._id} key={category._id}>
                      {category.name}
                    </option>)
                }
              </select>
            </div>
            <div className=" w-[100%] md:w-[45%] mb-[10px] flex justify-between items-center">
              <label htmlFor="title"> السعر</label>
              <input name="price" value={updateFormik.values.price} onChange={updateFormik.handleChange} onBlur={updateFormik.handleBlur} type="text" id="name" className="w-[65%] md:w-[70%] mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm" />
            </div>
            <div className=" w-[100%] flex flex-col mb-3">
              <label htmlFor="description" className="mb-3">وصف المشروع</label>
              <textarea className="bg-transparent h-32 p-2 rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm"
                name="description" value={updateFormik.values.description} onChange={updateFormik.handleChange} onBlur={updateFormik.handleBlur} id=""></textarea>
            </div>
            <div className="bg-new cursor-pointer w-[100%] min-h-[130px]  md:min-h-[150px] rounded-xl flex flex-col justify-center items-center">
              <label htmlFor="imgs-updated" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] flex flex-col justify-between h-[60%]">
                <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
                البوم صور المشروع
              </label>
              <input id="imgs-updated" type="file" name="images" multiple accept="image/*" hidden onChange={handleUpdateImages} />
              {updatePreviewImages.length > 0 && (
                <div className="flex flex-wrap justify-between md:justify-start w-[100%] h-auto ">
                  {updatePreviewImages.map((src, i) => (
                    <img key={i} src={src} alt="preview" className="mt-2 md:mr-4 w-[120px] h-[120px] rounded-[8px] object-cover" />
                  ))}
                </div>
              )}
            </div>
            <div className="bg-new mt-3 cursor-pointer w-[100%] h-[130px] md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
              <label htmlFor="img-update" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] flex flex-col justify-between h-[60%]">
                <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
                {typeof updateFormik.values.mainImage === "string"
                  ? updateFormik.values.mainImage.split("/").pop()
                  : updateFormik.values.mainImage?.name || "أضف صورة المشروع"}
              </label>
              <input type="file" name="mainImage"
                onChange={(event) => {
                  updateFormik.setFieldValue("mainImage", event.currentTarget.files[0]);
                }} onBlur={updateFormik.handleBlur} id="img-update" className="hidden" />
            </div>
            <button type="submit" className="mt-4 w-[120px] h-[50px] rounded-md bg-green text-white">تعديل</button>
          </form>
        </div>
      </dialog>
      <Toaster />
    </div>
  )
}
