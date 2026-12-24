
const Relationship = require("../model/investore_company_relatonship_opertion").Relationship;


exports.insertdata = (req, res) => {

    let relationship = new Relationship();


    let data = relationship.indertdata();

    data.then((success) => {
        console.log(success)
    }).catch((error) => {
        console.log(error)
    })

}

exports.searchdata = (req, res) => {

    let relationship = new Relationship();

    let data = relationship.findedata();

    data.then((success) => {
        console.log(success)
    }).catch((error) => {
        console.log(error)
    })
}