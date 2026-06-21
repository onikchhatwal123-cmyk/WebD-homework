const product = require("../models/product");

const productctrl = {
    
    home: (req, res) => {
        res.render("home");
    },

    
    getproduct: async (req, res) => {
        try {
            let search = req.query.search || "";
            let sort = req.query.sort || "";
            
            
            let allproduct = await product.find();

            
            if (search.trim() !== "") {
                let searchText = search.trim().toLowerCase();

                allproduct = allproduct.filter(function (p) {
                   
                    let nameMatch = p.productName ? p.productName.toLowerCase().includes(searchText) : false;
                    let categoryMatch = p.category ? p.category.toLowerCase().includes(searchText) : false;
                    let companyMatch = p.company ? p.company.toLowerCase().includes(searchText) : false;

                    return nameMatch || categoryMatch || companyMatch;
                });
            }

           
            if (sort === "low") {
                allproduct.sort(function (a, b) {
                    return a.price - b.price; 
                });
            } else if (sort === "high") {
                allproduct.sort(function (a, b) {
                    return b.price - a.price; 
                });
            }

            
            res.render("index", { allproduct, search, sort });
        } catch (err) {
            res.status(500).send(err.message);
        }
    },

   
    insertproduct: (req, res) => {
        res.render("add"); 
    },

   
    createproduct: async (req, res, next) => {
        try {
          
            const { productName, category, company, price, stock } = req.body;
            
           
            await product.create({ productName, category, company, price, stock });
            res.redirect("/"); 
        } catch (err) {
            next(err);
        }
    },

    
    updateproduct: async (req, res) => {
        try {
            await product.findByIdAndUpdate(req.params.userid, req.body, { new: true });
            res.redirect("/");
        } catch (err) {
            res.status(500).send(err.message);
        }
    },

   
    editproduct: async (req, res) => {
        try {
            const data = await product.findById(req.params.userid);
            res.render("edit", { data });
        } catch (err) {
            res.status(500).send(err.message);
        }
    },

    
    deleteproduct: async (req, res) => {
        try {
            await product.findByIdAndDelete(req.params.userid);
            res.redirect("/");
        } catch (err) {
            res.status(500).send(err.message);
        }
    }
};

module.exports = productctrl;