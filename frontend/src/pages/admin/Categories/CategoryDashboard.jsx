import { useState, useEffect } from "react";

export default function CategoryDashboard() {

    const API = "http://localhost/Lavenza_Final/backend/admin/";

    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");

    const [categoryName, setCategoryName] = useState("");

    const [editingId, setEditingId] = useState(null);

    // ===========================
    // Load Categories
    // ===========================

    const loadCategories = () => {

        fetch(API + "get_categories.php")
            .then(res => res.json())
            .then(data => {

                setCategories(data);

            })
            .catch(err => {

                console.log(err);

            });

    };

    useEffect(() => {

        loadCategories();

    }, []);

    // ===========================
    // Add Category
    // ===========================

    const handleAdd = async () => {

        if (categoryName.trim() === "") {

            alert("Enter category name");
            return;

        }

        const formData = new FormData();

        formData.append("categoryName", categoryName);

        const res = await fetch(API + "add_category.php", {

            method: "POST",
            body: formData

        });

        const data = await res.json();

        if (data.success) {

            alert("Category Added");

            setCategoryName("");

            loadCategories();

        } else {

            alert(data.message);

        }

    };
        // ===========================
    // Delete Category
    // ===========================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this category?")) return;

        const formData = new FormData();
        formData.append("categoryId", id);

        const res = await fetch(API + "delete_category.php", {

            method: "POST",
            body: formData

        });

        const data = await res.json();

        if (data.success) {

            alert("Category Deleted");

            loadCategories();

        } else {

            alert(data.message);

        }

    };



    // ===========================
    // Edit Category
    // ===========================

    const handleEdit = (category) => {

        setEditingId(category.categoryId);

        setCategoryName(category.categoryName);

    };



    // ===========================
    // Update Category
    // ===========================

    const handleUpdate = async () => {

        if (categoryName.trim() === "") {

            alert("Category name required");

            return;

        }

        const formData = new FormData();

        formData.append("categoryId", editingId);

        formData.append("categoryName", categoryName);

        const res = await fetch(API + "update_category.php", {

            method: "POST",

            body: formData

        });

        const data = await res.json();

        if (data.success) {

            alert("Category Updated");

            setEditingId(null);

            setCategoryName("");

            loadCategories();

        } else {

            alert(data.message);

        }

    };



    // ===========================
    // Search Filter
    // ===========================

    const filteredCategories = categories.filter((cat) =>

        cat.categoryName
            .toLowerCase()
            .includes(search.toLowerCase())

    );
        return (

        <div style={{ padding: "30px" }}>

            <h2>Category Management</h2>

            <br />

            <input
                type="text"
                placeholder="Search Category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    width: "300px",
                    padding: "10px",
                    marginBottom: "20px"
                }}
            />

            <br />

            <input
                type="text"
                placeholder="Category Name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                style={{
                    width: "300px",
                    padding: "10px"
                }}
            />

            &nbsp;

            {

                editingId ?

                    <button onClick={handleUpdate}>

                        Update

                    </button>

                    :

                    <button onClick={handleAdd}>

                        Add

                    </button>

            }

            <br />
            <br />

            <table
                border="1"
                cellPadding="10"
                width="700"
                style={{
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Category</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filteredCategories.length > 0 ?

                            filteredCategories.map((cat) => (

                                <tr key={cat.categoryId}>

                                    <td>

                                        {cat.categoryId}

                                    </td>

                                    <td>

                                        {cat.categoryName}

                                    </td>

                                    <td>

                                        <button
                                            onClick={() => handleEdit(cat)}
                                        >
                                            Edit
                                        </button>

                                        &nbsp;

                                        <button
                                            onClick={() => handleDelete(cat.categoryId)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                            :

                            <tr>

                                <td
                                    colSpan="3"
                                    align="center"
                                >

                                    No Categories Found

                                </td>

                            </tr>

                    }

                </tbody>

            </table>

        </div>

    );

}