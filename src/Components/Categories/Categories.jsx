// import React from 'react'

import axios from "axios"
import { useMutation, useQuery, useQueryClient } from "react-query"
import { getImageUrl } from "../../Utils/getImageURL"
import { useContext, useState } from "react"
import { UserContext } from "../../Context/UserContext"
import { useFormik } from "formik"
import * as Yup from 'yup'
import toast, { Toaster } from "react-hot-toast"


export default function Categories() {

  // let [userToken]=useContext()
  // const [isModalOpen, setIsModalOpen] = useState(false);
  // const openModal = () => {
  //       // setProjectDetails(item);
  //       setIsModalOpen(true);
  //   }
  //   const closeModal = () => {
  //       // setProjectDetails(null);
  //       setIsModalOpen(false);
  //     };
  let { userToken } = useContext(UserContext)
  const queryClient = useQueryClient()
  let [editCat, setEditCat] = useState(null)

  //show data
  function fetchCategory() {
    return axios.get('http://localhost:3000/api/v1/categories/')
  }
  let { data } = useQuery(`fetchCategory`, fetchCategory)

  //delete 
  const deleteCategory = useMutation(
    (id) =>
      axios.delete(`http://localhost:3000/api/v1/categories/${id}`, {
        headers: { Authorization: `Bearer ${userToken}` },
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("fetchCategory")
      },
      onError: (error) => {
        console.log(error.response?.data?.message);

      }
    }
  )

  //insert 
  const insertCategory = useMutation(
    (values) => {
      const formData = new FormData();
      formData.append("name", values.name);
      if (values.category) formData.append("category", values.category);
      // if (values.category) formData.append("category", values.category);
      formData.append("icon", values.icon);
      formData.append("image", values.image);

      return axios.post("http://localhost:3000/api/v1/categories/", formData, {
        headers: {
          Authorization: `Bearer ${userToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("fetchCategory");
        toast.success("تمت إضافة القسم بنجاح ");
        formik.resetForm();
      },
      onError: (error) => {
        console.log("Error adding category:", error.response?.data?.message);
        toast.error("فشل في إضافة القسم ");
      },
    }
  );

  //Update 
  let editCategory = useMutation(({ id, values }) => {
    const formData = new FormData();
    formData.append("name", values.name);
    if (values.category) formData.append("category", values.category);
    formData.append("icon", values.icon);
    formData.append("image", values.image);
    return axios.put(`http://localhost:3000/api/v1/categories/${id}`, formData, {
      headers: {
        Authorization: `Bearer ${userToken}`,
        "Content-Type": "multipart/form-data",
      },
    })
  }, {
    onSuccess: () => {
      queryClient.invalidateQueries("fetchCategory");
      toast.success("تمت إضافة القسم بنجاح ");
      setEditCat(null)
      formik.resetForm();
      setEditCat(null);
      document.getElementById("my_modal_3").close();
    },
    onError: (error) => {
      console.log("Error updating category:", error.response?.data?.message);
      toast.error("فشل في تعديل القسم ❌");
    },
  })
  let validation = Yup.object({
    name: Yup.string().required(),
    category: Yup.string().nullable(),
    icon: Yup.mixed().required(),
    image: Yup.mixed().required(),

  })
  let formik = useFormik({
    initialValues: {
      name: "",
      category: "",
      icon: "",
      image: "",
      isSubCat: false,
    },
    validationSchema: validation,
    onSubmit: (values) => {
      if (editCat && editCat._id) {
        editCategory.mutate({ id: editCat._id, values });
      } else {
        insertCategory.mutate(values);
      }
    }
  })
  return (
    <div className=" w-[100%] ">
      <div className="mb-16 ">
        <p className="text-main_brown font-bold text-3xl mb-10">إضافة قسم جديد</p>
        <form onSubmit={formik.handleSubmit} action="" className="flex flex-wrap justify-between">
          <div className="w-[100%] md:flex md:justify-between mb-[10px]">
            <div className=" w-[100%] md:w-[45%] mb-[10px] flex justify-between items-center">
              <label htmlFor="name">إسم القسم </label>
              <input name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" id="name" className="w-[65%] md:w-[70%] mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm" />
            </div>
            <div className="w-[100%] md:w-[45%] flex justify-between items-center">
              <div className="w-[30%] md:w-[25%] flex justify-between items-center">
                <input type="checkbox" checked={formik.values.isSubCat} onChange={(e) => {
                  formik.setFieldValue("isSubCat", e.target.checked);
                  if (!e.target.checked) {
                    formik.setFieldValue("category", "");
                  }
                }} id="subc" />
                <label htmlFor="subc">قسم فرعي</label>
              </div>
              {formik.values.isSubCat && (
                <select name="category"
                  value={formik.values.category}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur} className="w-[65%] md:w-[70%] mb-3 h-11 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red placeholder-grad_brown text-sm">
                  <option value="" disabled>اختر القسم</option>
                  {
                    data?.data?.filter((maincat) => !maincat.category)
                      .map((cat) => {
                        return <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      })
                  }
                </select>
              )}
            </div>
          </div>
          <div className="bg-new cursor-pointer w-[45%] h-[130px] md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
            <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
            <label htmlFor="icn" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%]">
              {formik.values.icon ? formik.values.icon.name : "أضف الأيقونة"}</label>
            <input type="file" name="icon"
              onChange={(event) => {
                formik.setFieldValue("icon", event.currentTarget.files[0]);
              }}
              onBlur={formik.handleBlur} id="icn" className="hidden" />
          </div>
          <div className="bg-new cursor-pointer w-[45%] h-[130px]  md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
            <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
            <label htmlFor="img" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] ">
              {formik.values.image ? formik.values.image.name : "أضف الصورة"}</label>
            <input type="file" name="image"
              onChange={(event) => {
                formik.setFieldValue("image", event.currentTarget.files[0]);
              }} onBlur={formik.handleBlur} id="img" className="hidden" />
          </div>
          <button className="w-[120px] h-[50px] rounded-md bg-green mt-5 text-white text-lg" type="submit">إضافة</button>
        </form>
      </div>
      <div >
        <p className="text-main_brown font-bold text-3xl mb-10">الأقسام</p>
        {
          data?.data
            .filter((cat) => !cat.category)
            .map((mainCategory) => {
              const isSubCategories = data?.data.filter(
                (sub) => sub.category === mainCategory._id
              );
              return <div className="" key={mainCategory._id}>
                <div className="bg-new h-[100px] border-t-2 border-clients_brown rounded-t-md flex justify-between">
                  <img className="W-[80px] h-[80px] rounded-md" src={getImageUrl(mainCategory.icon.url)} alt={mainCategory.image.alt} />
                  <div className="w-[60%] flex flex-col md:flex-row md:justify-between md:items-center justify-evenly">
                    <p>{mainCategory.name}</p>
                    <div className="flex">
                      {
                        isSubCategories.length === 0 && (<button onClick={() => deleteCategory.mutate(mainCategory._id)} className="group w-[60px] h-[30px] rounded-md hover:bg-red-700 transition-all duration-300">
                          <i className="fa-solid fa-trash text-red-700 text-lg group-hover:text-white"></i>
                        </button>)
                      }
                      <button className="group w-[60px] h-[30px] rounded-md hover:bg-green transition-all duration-300 "
                        onClick={() => {
                          setEditCat(mainCategory);
                          formik.setValues({
                            name: mainCategory.name,
                            category: mainCategory.category || "",
                            icon: "",
                            image: "",
                            isSubCat: !!mainCategory.category,
                          });
                          document.getElementById("my_modal_3").showModal();
                        }}
                      // onClick={() => {
                      //   setEditCat(mainCategory)
                      //   formik.setValues({
                      //     name: mainCategory.name,
                      //     category: mainCategory.category || "",
                      //     icon: mainCategory.icon || "",
                      //     image: getImageUrl(mainCategory.image.url) || "",
                      //     isSubCat: !!mainCategory.category
                      //   })
                      // }}
                      >
                        <i className="fa-solid fa-pen-to-square text-green text-lg group-hover:text-white"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pt-4 bg-new rounded-b-md  ">
                  {
                    data?.data
                      .filter((sub) => sub.category === mainCategory._id)
                      .map((subCategory, ind) => {
                        return <div key={subCategory._id} className="pr-5 py-2 flex justify-between rounded-t-md border-t-2 border-bage">
                          <p className="">{`${(ind + 1).toLocaleString('ar-EG')}- ${subCategory.name}`}</p>
                          <div className="flex">
                            <button onClick={() => deleteCategory.mutate(subCategory._id)} className="group w-[60px] h-[30px] rounded-md hover:bg-red-700 transition-all duration-300">
                              <i className="fa-solid fa-trash text-red-700 text-lg group-hover:text-white"></i>
                            </button>

                            <button className="group w-[60px] h-[30px] rounded-md hover:bg-green transition-all duration-300 "
                              onClick={() => {
                                setEditCat(subCategory);
                                formik.setValues({
                                  name: subCategory.name,
                                  category: subCategory.category || mainCategory._id,
                                  icon: "",
                                  image: "",
                                  isSubCat: true,
                                });
                                document.getElementById("my_modal_3").showModal();
                              }}
                            >
                              <i className="fa-solid fa-pen-to-square text-green text-lg group-hover:text-white"></i>
                            </button>
                          </div>
                        </div>
                      })
                  }
                </div>
              </div>
            })
        }
      </div>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      {/* <button className="btn" onClick={() => document.getElementById('my_modal_3').showModal()}>open modal</button> */}
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <p className="text-xl mt-5">تعديل القسم </p>
          <form onSubmit={formik.handleSubmit} className=" flex flex-wrap justify-between mt-4" action="">
            <div className="w-[100%] mb-4">
              <label htmlFor="" className="text-lg">الإسم</label>
              <input type="text" name="name"
                className="mr-2 h-10 p-2 bg-transparent rounded-lg border-r-2 border-b-2 border-deep_red text-sm"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur} />
              {
                editCat?.category &&(<label htmlFor="sub" className="text-deep_red mr-2">قسم فرعي</label>
                )
              }
            </div>
            <div className="bg-new cursor-pointer w-[45%] h-[130px] md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
              <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
              <label htmlFor="icn" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%]">
                {formik.values.icon ? formik.values.icon.name : "أضف الأيقونة"}</label>
              <input type="file" name="icon"
                onChange={(event) => {
                  formik.setFieldValue("icon", event.currentTarget.files[0]);
                }}
                onBlur={formik.handleBlur} id="icn" className="hidden" />
            </div>
            <div className="bg-new cursor-pointer w-[45%] h-[130px]  md:h-[150px] rounded-xl flex flex-col justify-evenly items-center">
              <i className="fa-solid fa-circle-plus text-dark_brown text-[40px]"></i>
              <label htmlFor="img" className="text-dark_brown cursor-pointer text-center truncate max-w-[90%] ">
                {formik.values.image ? formik.values.image.name : "أضف الصورة"}</label>
              <input type="file" name="image"
                onChange={(event) => {
                  formik.setFieldValue("image", event.currentTarget.files[0]);
                }} onBlur={formik.handleBlur} id="img" className="hidden" />
            </div>
            <button type="submit" className="mt-4 w-[120px] h-[50px] rounded-md bg-green text-white">تعديل</button>
          </form>
        </div>
      </dialog>
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  )
}
