import Slider from "react-slick";
import PropTypes from "prop-types";

export default function Modal({ isOpen, onClose, projectDetails}) {
  const settings = {
    dots: true,
    infinite: projectDetails?.images?.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };
  

  if (!isOpen) return null;

  return (
    <dialog open className="modal">
      <div className="modal-box w-11/12 max-w-5xl h-[500px] md:h-[700px]">
        <form method="dialog" className="mb-10">
            <button
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            onClick={onClose}
            >
            ✕
            </button>
        </form>
        {projectDetails && (
          <>
            <Slider {...settings} className="mb-10">
              {projectDetails.images.map((image, index) => (
                <div
                  key={index}
                  className="bg-pink-500 h-[200px] md:h-[300px] lg:h-[350px]"
                >
                  <img
                    onContextMenu={(e) => e.preventDefault()}
                    src={`http://localhost:3000/${image.url.replace(/\\/g, "/")}`}
                    alt={image.alt}
                    className="w-[100%] h-[100%]"
                  />
                </div>
              ))}
            </Slider>
            <div className="pt-5 border-t-2 border-text_white">
              <p className="text-dark_brown">{projectDetails.description}</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

Modal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    projectDetails: PropTypes.shape({
      images: PropTypes.arrayOf(PropTypes.string).isRequired,
      description: PropTypes.string.isRequired,
    }),
  }
