
// const Companyd = require("../model/companyoperations").Companyd;


// exports.icomdata = (req, res) => {

//     let company = new Companyd();

//     let company_name = req.body.company_name;
//     let corporate_id = req.body.corporate_id;
//     let company_cin_no = req.body.company_cin_no;
//     let compay_type = req.body.compay_type;
//     let epprox_expexted_expected_market_cap = req.body.epprox_expexted_expected_market_cap;
//     let coonect_type = req.body.connect_type;
//     let linked_ir = req.body.linked_ir;

//     // let decryptedData = req.decryptedData;

//     let data = company.icompanydata(company_name, corporate_id, company_cin_no, compay_type, epprox_expexted_expected_market_cap, coonect_type, linked_ir);

//     // let data = company.incompanydata()

//     data.then((success) => {
//         res.status(201).json({
//             message: "Data inserted successfully",
//             data: success
//         });
//         console.log(success)

//     }).catch((error) => {
//         console.log(error)
//     })


// }

// exports.getcompanydata = (req, res) => {

//     let Company =  new Companyd();

//     let data = Company.gcompanydata();

//     data.then((success) => {
//         console.log(success)
//     }).catch((error) => {
//         console.log(error)
//     })
// }



const Companyd = require("../model/companyoperations").Companyd;

const { encryptPII, decryptPII } =require("../utils/piiencryption");

exports.icomdata = (req, res) => {

    let company = new Companyd();

    // Data decrypted by E2EE middleware
    let decryptedData = req.decryptedData;

    let company_name = decryptedData.company_name;
    let corporate_id = decryptedData.corporate_id;
    let company_cin_no = decryptedData.company_cin_no;
    let compay_type = decryptedData.compay_type;
    let epprox_expexted_expected_market_cap = decryptedData.epprox_expexted_expected_market_cap;
    let coonect_type = decryptedData.connect_type;
    let linked_ir = decryptedData.linked_ir;

    // Example PII fields
    // let investor_email = encryptPII(decryptedData.investor_email);
    // let investor_phone = encryptPII(decryptedData.investor_phone);

    let data = company.icompanydata(
        company_name,
        corporate_id,
        company_cin_no,
        compay_type,
        epprox_expexted_expected_market_cap,
        coonect_type,
        linked_ir,
      
    );

    data.then((success) => {
        res.status(201).json({
            message: "Data inserted successfully",
            data: success
        });

    }).catch((error) => {
        console.log(error);

        res.status(500).json({
            message: "Data insertion failed"
        });
    });
};
