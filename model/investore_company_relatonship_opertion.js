const getdb = require("../utils/database").getdb;

class Relationship {

    indertdata() {

        let db = getdb();

        let data = db.collection("investor_company_relationship_all").insertOne({}).then((success) => {

            return success

        }).catch((error) => {
            console.log(error)
        })

        return data

    }

    findedata() {

        let db = getdb();

        let data = db.collection("investore_company_realtionship_all").find({}).toArray().then((succees) => {
            console.log(succees)

            return succees
        }).catch((error) => {

            return error
        })

        return data
    }
}

exports.Relationship = Relationship;