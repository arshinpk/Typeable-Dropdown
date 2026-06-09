import { useState } from "react"
import { countries } from "../Data/countries"
import './SearchBox.css'

export default function SearchBox() {
    const [searchKey, setSearchKey] = useState("");

    const filterCountry = countries.filter((country) =>
        country.toLowerCase().startsWith(searchKey.toLowerCase())
    );

    return (
        <div className="search-container">
            <h1 className="search-title">🌍 Search Your Country</h1>
            <input type="text" className="search-input" placeholder="Search your country" onChange={(e) => setSearchKey(e.target.value)} />
            <ul className="country-list">
                {filterCountry.length > 0 ? (
                    filterCountry.map((country) => (
                        <li key={country} className="country-item">
                            {country}
                        </li>
                    ))
                ) : (
                    <li className="no-results">No countries found</li>
                )}
            </ul>
        </div>
    )
}