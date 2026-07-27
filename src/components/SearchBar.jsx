import "./SearchBar.css";

function SearchBar() {

    return (

        <div className="search-section">

            <input

                type="text"

                placeholder="Search..."

            />

            <select>

                <option>All</option>

            </select>

        </div>

    );

}

export default SearchBar;