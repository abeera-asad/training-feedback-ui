import "./PageHeader.css";

function PageHeader({ title, buttonText, onButtonClick }) {

    return (

        <div className="page-header">

            <div>

                <div className="breadcrumb">
                    Home / {title}
                </div>

                <h1>{title}</h1>

            </div>

            {buttonText && (

                <button
                    className="primary-btn"
                    onClick={onButtonClick}
                >
                    + {buttonText}
                </button>

            )}

        </div>

    );

}

export default PageHeader;