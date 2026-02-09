// import React, { useState, useEffect } from "react";
// import {
//   Form,
//   Input,
//   Slider,
//   Button,
//   Upload,
//   Typography,
//   Modal,
//   Select,
//   Row,
//   Col,
// } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import axios from "axios";
// import config from "../../../config";
// import { Snackbar, Alert } from "@mui/material";
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;

// const styles = {
//   container: {
//     width: "80%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     padding: "20px",
//     backgroundColor: "#fff",
//     borderRadius: "8px",
//     boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//     marginTop: "140px",
//     marginBottom: "50px",
//   },
//   title: {
//     textAlign: "center",
//     marginBottom: "20px",
//     fontWeight: "700",
//     fontSize: "24px",
//     color: "#333",
//   },
//   inputStyle: {
//     height: "50px",
//     borderRadius: "4px",
//     border: "1px solid #d9d9d9",
//     transition: "border-color 0.3s",
//   },
//   button: {
//     backgroundColor: "#1890ff",
//     borderColor: "#1890ff",
//     borderRadius: "4px",
//     transition: "background-color 0.3s, border-color 0.3s",
//   },
//   uploadButton: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     border: "1px dashed #d9d9d9",
//     borderRadius: "4px",
//     height: "50px",
//     marginTop: "10px",
//   },
//   uploadText: {
//     marginLeft: "8px",
//   },
// };

// const CementpostForm = () => {
//   const [form] = Form.useForm();
//   const [formData, setFormData] = useState({
//     userId: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//     selectedStateId: "",
//     selectedStateName: "",
//     selectedDistrictId: "",
//     selectedDistrictName: "",
//     selectedCityId: "",
//     selectedCityName: "",
//     brand: "Ramco Cements",
//     cementType: "",
//     quantity: 1,
//     price: "",
//     images: [],
//     description: "",
//   });

//   const [fileList, setFileList] = useState([]);
//   const [previewImage, setPreviewImage] = useState("");
//   const [previewVisible, setPreviewVisible] = useState(false);
//   const [previewTitle, setPreviewTitle] = useState("");

//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarSeverity, setSnackbarSeverity] = useState("success");
//   const [formSubmitted, setFormSubmitted] = useState(false);

  
//   const [states, setStates] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [cities, setCities] = useState([]);

//   useEffect(() => {
//     const authToken = localStorage.getItem("authToken");
  
//     if (authToken) {
//       axios
//         .get(`${config.apiURL}/api/getprofile`, {
//           headers: {
//             Authorization: `Bearer ${authToken}`,
//           },
//         })
//         .then((response) => {
//           const { _id, username, email, phoneNumber } = response.data;
//           form.setFieldsValue({
//             userId: _id,
//             name: username,
//             email,
//             phoneNumber,
//           });
  
//           console.log("User profile fetched:", response.data); 
//           setFormData((prevData) => ({
//             ...prevData,
//             userId: _id,
//             name: username,
//             email,
//             phoneNumber,
//           }));
//         })
//         .catch((error) => {
//           console.error("Error fetching user data:", error);
//         });
//     }
//   }, [form]);
  
//   useEffect(() => {
//     const fetchStates = async () => {
//       try {
//         const response = await fetch(`${config.apiURL}/api/states`);
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setStates(
//             data.map((state) => ({
//               id: state.geonameId,
//               name: state.name,
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("Failed to fetch states:", error);
//       }
//     };
//     fetchStates();
//   }, []);
//   useEffect(() => {
//     if (formData.selectedStateId) {
//       const fetchDistricts = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/districts?stateGeonameId=${formData.selectedStateId}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setDistricts(
//               data.map((district) => ({
//                 id: district.geonameId,
//                 name: district.name,
//               }))
//             );
//           }
//           setCities([]); 
//         } catch (error) {
//           console.error("Failed to fetch districts:", error);
//         }
//       };
//       fetchDistricts();
//     }
//   }, [formData.selectedStateId]);
  
//   useEffect(() => {
//     if (formData.selectedDistrictId) {
//       const fetchCities = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/cities?districtGeonameId=${formData.selectedDistrictId}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setCities(
//               data.map((city) => ({
//                 id: city.geonameId,
//                 name: city.name,
//               }))
//             );
//           }
//         } catch (error) {
//           console.error("Failed to fetch cities:", error);
//         }
//       };
//       fetchCities();
//     }
//   }, [formData.selectedDistrictId]);

//   useEffect(() => {
//     if (formSubmitted) {
//       const resetData = {
//         userId: formData.userId,
//         name: formData.name,
//         email: formData.email,
//         phoneNumber: formData.phoneNumber,
//         shopAddress: "",
//         brand: "Ramco Cements",
//         cementType: "",
//         quantity: 1,
//         price: "",
//         images: [],
//         description: "",
//       };
      
//       setFormData(resetData);
//       setFileList([]);
//       form.resetFields();
//       form.setFieldsValue(resetData); 
//       setFormSubmitted(false);
//     }
//   }, [formSubmitted, form, formData]);

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
//   };

//   const handleChange = (changedValues) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       ...changedValues,
//     }));
//   };

//   const handleUploadChange = ({ fileList }) => {
//     setFileList(fileList);
//     setFormData((prevData) => ({
//       ...prevData,
//       images: fileList.map((file) => file.originFileObj),
//     }));
//   };
//   const handleQuantityChange = (value) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       quantity: value,
//     }));
//   };
//   const handlePreview = async (file) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }

//     setPreviewImage(file.url || file.preview);
//     setPreviewVisible(true);
//     setPreviewTitle(
//       file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
//     );
//   };

//   const validateFormFields = () => {
//     const requiredFields = [
//       "shopAddress",
//       "cementType",
//       "price",
//       "quantity",
//       "description",
//     ];
//     for (const field of requiredFields) {
//       if (!formData[field]) {
//         setSnackbarMessage(`Please fill in the ${field}!`);
//         setSnackbarSeverity("error");
//         setSnackbarOpen(true);
//         return false;
//       }
//     }
//     if (fileList.length === 0) {
//       setSnackbarMessage("Please upload at least one image!");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (values) => {
//     const formDataToSend = new FormData();
  
//     // Collect basic form values
//     const userId = form.getFieldValue("userId");
//     const phoneNumber = form.getFieldValue("phoneNumber");
  
//     // Append form values to FormData object
//     formDataToSend.append("userId", userId);
//     formDataToSend.append("name", values.name);
//     formDataToSend.append("email", values.email);
//     formDataToSend.append("phoneNumber", phoneNumber);
  
//     // Add new fields (state, district, city)
//     formDataToSend.append("state", formData.selectedStateName);
//     formDataToSend.append("district", formData.selectedDistrictName);
//     formDataToSend.append("city", formData.selectedCityName);
  
//     // Other fields like cement details
//     formDataToSend.append("brand", values.brand);
//     formDataToSend.append("cementType", values.cementType);
//     formDataToSend.append("quantity", values.quantity);
//     formDataToSend.append("price", values.price);
//     formDataToSend.append("description", values.description);
  
//     // Handle file upload (images)
//     if (formData.images && formData.images.length > 0) {
//       formData.images.forEach((file) => {
//         formDataToSend.append("images", file);
//       });
//     } else {
//       setSnackbarMessage("Please upload at least one image.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return;
//     }
  
//     // Send the data via POST request
//     try {
//       const response = await axios.post(
//         `${config.apiURL}/cementRoutes/cement`,
//         formDataToSend,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
  
//       console.log("Form Data Submitted: ", response.data);
  
//       // Handle success
//       setSnackbarMessage("Form submitted successfully!");
//       setSnackbarSeverity("success");
//       setSnackbarOpen(true);
  
//       // Optionally reset the form and clear file list
//       setFormSubmitted(true);
//       setFormData({}); // Clear the formData state if you want to reset the form
//       setFileList([]); // Clear the file list if you want to reset the file upload section
//       form.resetFields(); // If you are using antd form instance, this will reset fields
  
//     } catch (error) {
//       console.error("Error submitting form: ", error);
//       setSnackbarMessage("Error submitting form. Please try again.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//     }
//   };
  

//   const getBase64 = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result);
//       reader.onerror = (error) => reject(error);
//     });
//     const inputStyle = { height: "50px" }; 
//   return (
//     <>
//       <Navbar />
//       <div style={styles.container}>
//         <Title level={1} style={styles.title}>
//           Cement Seller
//         </Title>
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleSubmit}
//           onValuesChange={handleChange}
//           initialValues={formData}
//         >
//           <Row gutter={16}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Name"
//                 name="name"
//                 rules={[{ required: true, message: "Please input your name!" }]}
//               >
//                 <Input style={styles.inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Email ID"
//                 name="email"
//                 rules={[{ required: true, message: "Please input your email!" }]}
//               >
//                 <Input type="email" style={styles.inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Row gutter={16}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Phone Number"
//                 name="phoneNumber"
//                 rules={[{ required: true, message: "Please input your phone number!" }]}
//               >
//                 <Input type="tel" style={styles.inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* State, District, and City Selectors */}
//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item label="State" name="selectedStateId" required>
//               <Select
//                 value={formData.selectedStateId}
//                 onChange={(value) => {
//                   const selectedState = states.find((state) => state.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedStateId: selectedState ? selectedState.id : "",
//                     selectedStateName: selectedState ? selectedState.name : "",
//                     selectedDistrictId: "", // reset district
//                     selectedCityId: "", // reset city
//                   }));
//                 }}
//                 style={inputStyle}
//               >
//                 {states.map((state) => (
//                   <Option key={state.id} value={state.id}>
//                     {state.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>

//           <Col span={12}>
//             <Form.Item label="District" name="selectedDistrictId" required>
//               <Select
//                 value={formData.selectedDistrictId}
//                 onChange={(value) => {
//                   const selectedDistrict = districts.find((district) => district.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedDistrictId: selectedDistrict ? selectedDistrict.id : "",
//                     selectedDistrictName: selectedDistrict ? selectedDistrict.name : "",
//                     selectedCityId: "", // reset city
//                   }));
//                 }}
//                 style={inputStyle}
//                 disabled={!formData.selectedStateId}
//               >
//                 {districts.map((district) => (
//                   <Option key={district.id} value={district.id}>
//                     {district.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item label="City" name="selectedCityId" required>
//               <Select
//                 value={formData.selectedCityId}
//                 onChange={(value) => {
//                   const selectedCity = cities.find((city) => city.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedCityId: selectedCity ? selectedCity.id : "",
//                     selectedCityName: selectedCity ? selectedCity.name : "",
//                   }));
//                 }}
//                 style={inputStyle}
//                 disabled={!formData.selectedDistrictId}
//               >
//                 {cities.map((city) => (
//                   <Option key={city.id} value={city.id}>
//                     {city.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>
//           <Row gutter={16}>
//            <Col span={12}>
//             <Form.Item
//               label="Brand"
//               name="brand"
//               rules={[{ required: true, message: "Please select a brand!" }]}
//             >
//               <Select
//                 value={formData.brand}
//                 onChange={(value) => handleChange({ brand: value })}
//                 style={inputStyle}
//               >
//                 {[
//                   "Ramco Cements",
//                   "Orient Cement",
//                   "HeidelbergCement",
//                   "Ambuja Cements",
//                   "Dalmia Bharat",
//                   "India Cements",
//                   "UltraTech Cement",
//                   "Tamilnadu Cements",
//                   "Zuari Cements",
//                   "Dhandapani Cements",
//                   "Chettinad Cements",
//                   "Shree Cement",
//                   "Birla Corporation",
//                 ].map((brand) => (
//                   <Option key={brand} value={brand}>
//                     {brand}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Cement Type"
//                 name="cementType"
//                 rules={[{ required: true, message: "Please input the cement type!" }]}
//               >
//                 <Input style={styles.inputStyle} />
//               </Form.Item>
//             </Col>
//             <Col span={12}>
//             <Form.Item label="Quantity (Kg)" name="quantity">
//               <Slider
//                 min={1}
//                 max={1000}
//                 onChange={handleQuantityChange}
//                 value={formData.quantity}
//                 marks={{
//                   1: "1 Kg",
//                   250: "250 Kg",
//                   500: "500 Kg",
//                   750: "750 Kg",
//                   1000: "1000 Kg",
//                 }}
//                 style={{ marginTop: "8px" }} 
//               />
//             </Form.Item>
//           </Col>
//           </Row>

//           <Row gutter={16}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Price"
//                 name="price"
//                 rules={[{ required: true, message: "Please input the price!" }]}
//               >
//                 <Input type="number" min={1} style={styles.inputStyle} />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item
//             label="Upload Images"
//             required
//             rules={[{ required: true, message: "Please upload at least one image!" }]}
//           >
//             <Upload
//               listType="picture-card"
//               fileList={fileList}
//               onChange={handleUploadChange}
//               onPreview={handlePreview}
//               beforeUpload={() => false}
//               multiple
//             >
//               <div style={styles.uploadButton}>
//                 <UploadOutlined />
//                 <span style={styles.uploadText}>Upload</span>
//               </div>
//             </Upload>
//           </Form.Item>

//           <Form.Item
//             label="Description"
//             name="description"
//             rules={[{ required: true, message: "Please provide a description!" }]}
//           >
//             <Input.TextArea style={styles.inputStyle} />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block style={styles.button}>
//               Submit
//             </Button>
//           </Form.Item>
//         </Form>

//         {/* Modal for Image Preview */}
//         <Modal
//           open={previewVisible}
//           title={previewTitle}
//           footer={null}
//           onCancel={() => setPreviewVisible(false)}
//         >
//           <img alt="preview" style={{ width: "100%" }} src={previewImage} />
//         </Modal>

//         <Snackbar
//           open={snackbarOpen}
//           autoHideDuration={6000}
//           onClose={handleSnackbarClose}
//         >
//           <Alert
//             onClose={handleSnackbarClose}
//             severity={snackbarSeverity}
//             sx={{ width: "100%" }}
//           >
//             {snackbarMessage}
//           </Alert>
//         </Snackbar>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default CementpostForm;
