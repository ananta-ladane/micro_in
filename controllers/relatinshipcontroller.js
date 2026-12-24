
const Relationship = require("../model/investore_company_relatonship_opertion").Relationship;


exports.insertdata = (req, res) => {

    let Relationship = new Relationship();


    let data = Relationship.indertdata();

    data.then((success) => {
        console.log(success)
    }).catch((error) => {
        console.log(error)
    })

}

exports.searchdata = (req, res) => {

    let Relationship = new Relationship();

    let data = Relationship.findedata();

    data.then((success) => {
        console.log(success)
    }).catch((error) => {
        console.log(error)
    })
}