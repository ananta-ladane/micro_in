
const getdb = require("../utils/database").getdb;

class Companyd {

    icompanydata(company_name, corporate_id, company_cin_no, company_type, expected_market_cap, connect_type, linked_ir) {

        let db = getdb()

        let data = db.collection("company-header-all").insertOne({ company_name: company_name, corporate_id: corporate_id, company_cin_no: company_cin_no, company_type: company_type, expected_market_cap: expected_market_cap, connect_type: connect_type, linked_ir: linked_ir }).then((success) => {

            console.log(success)
            console.log("insert data in mongodb")
            return success
        }).catch((error) => {
            console.log(error)
            return error
        })

        return data

    }

    gcompanydata() {

        let db = getdb();

        let data = db.collection("company-header-all").find({}).toArray().then((success) => {
            console.log(success)
            return success
        }).catch((error) => {
            return error
        })
        return data
    }
}

exports.Companyd = Companyd;