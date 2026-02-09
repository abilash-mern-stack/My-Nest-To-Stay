// import React, { useState, useEffect } from "react";
// import {
//   Form,
//   Input,
//   Button,
//   Select,
//   Upload,
//   Typography,
//   Modal,
//   Row,
//   Col,
// } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import axios from "axios";
// import Snackbar from "@mui/material/Snackbar";
// import Alert from "@mui/material/Alert";
// import config from "../../../config";
// import "../SalePost.css"; 
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;
// const { Option } = Select;

// const StonepostForm = () => {
//   const [form] = Form.useForm();

//   const [formData, setFormData] = useState({
//     userId: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//     stoneCategory: "Granite",
//     stoneType: "Whole",
//     quantity: "1 Tonne",
//     price: "",
//     images: [],
//     description: "",
//     selectedStateId: "",
//     selectedStateName: "",
//     selectedDistrictId: "",
//     selectedDistrictName: "",
//     selectedCityId: "",
//     selectedCityName: "",
//   });

//   const [fileList, setFileList] = useState([]);
//   const [previewImage, setPreviewImage] = useState("");
//   const [previewVisible, setPreviewVisible] = useState(false);
//   const [previewTitle, setPreviewTitle] = useState("");

//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarSeverity, setSnackbarSeverity] = useState("success");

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

//   const handleSubmit = async (values) => {
//     const formDataToSend = new FormData();
    
//     // Collect basic form values
//     const userId = form.getFieldValue("userId");
//     const phoneNumber = form.getFieldValue("phoneNumber");
  
//     formDataToSend.append("userId", userId);
//     formDataToSend.append("name", values.name);
//     formDataToSend.append("email", values.email);
//     formDataToSend.append("phoneNumber", phoneNumber);
    
//     // Add new fields (state, district, city)
//     formDataToSend.append("state", formData.selectedStateName);
//     formDataToSend.append("district", formData.selectedDistrictName);
//     formDataToSend.append("city", formData.selectedCityName);
  
//     // Other fields
//     formDataToSend.append("stoneCategory", values.stoneCategory);
//     formDataToSend.append("stoneType", values.stoneType);
//     formDataToSend.append("quantity", values.quantity);
//     formDataToSend.append("price", values.price);
//     formDataToSend.append("description", values.description);
  
//     // Add images
//     if (fileList && fileList.length > 0) {
//       fileList.forEach((file) => {
//         formDataToSend.append("images", file.originFileObj);
//       });
//     } else {
//       setSnackbarMessage("Please upload at least one image.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return;
//     }
  
//     // Post the data
//     try {
//       const response = await axios.post(
//         `${config.apiURL}/stoneRoute/stone`,
//         formDataToSend,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
  
//       setSnackbarMessage("Form submitted successfully!");
//       setSnackbarSeverity("success");
//       setSnackbarOpen(true);
  
//       // Clear form and file list
//       setFileList([]);
//       form.resetFields();
//     } catch (error) {
//       setSnackbarMessage("Error submitting form.");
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

//   const inputStyle = { height: "50px" }; 

//   return (
//     <>
//     <Navbar />
//     <div
//       className="container"
//       style={{ width: "80%", maxWidth: "1200px", margin: "0 auto",marginBottom:"50px",marginTop:"100px" }}
//     >
//       <Title
//         level={1}
//         style={{ textAlign: "center", marginBottom: "20px", fontWeight: "700" }}
//       >
//         Stone Seller
//       </Title>

//       <Form
//         form={form}
//         layout="vertical"
//         onFinish={handleSubmit}
//         onValuesChange={handleChange}
//         initialValues={formData}
//       >
//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Name"
//               name="name"
//               rules={[{ required: true, message: "Please input your name!" }]}
//             >
//               <Input style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item
//               label="Email ID"
//               name="email"
//               rules={[{ required: true, message: "Please input your email!" }]}
//             >
//               <Input type="email" style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Phone Number"
//               name="phoneNumber"
//               rules={[{ required: true, message: "Please input your phone number!" }]}
//             >
//               <Input type="tel" style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>

//         {/* State, District, and City Selectors */}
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
//                     selectedCityId: "", 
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

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Stone Category"
//               name="stoneCategory"
//               rules={[{ required: true, message: "Please select a category!" }]}
//             >
//               <Select
//                 value={formData.stoneCategory}
//                 onChange={(value) => handleChange({ stoneCategory: value })}
//                 style={inputStyle}
//               >
//                 {[
//                   "Granite",
//                   "Basalt and trap",
//                   "Serpentine",
//                   "Limestone",
//                   "Chalk",
//                   "Sandstone",
//                   "Caliche",
//                   "Marble",
//                   "Slate",
//                   "Quartzite",
//                   "Laterite",
//                   "Gneiss",
//                 ].map((category) => (
//                   <Option key={category} value={category}>
//                     {category}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item
//               label="Stone Type"
//               name="stoneType"
//               rules={[
//                 { required: true, message: "Please select a stone type!" },
//               ]}
//             >
//               <Select
//                 value={formData.stoneType}
//                 onChange={(value) => handleChange({ stoneType: value })}
//                 style={inputStyle}
//               >
//                 {["Whole", "Crushed"].map((type) => (
//                   <Option key={type} value={type}>
//                     {type}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item label="Quantity" name="quantity">
//               <Input value={formData.quantity} readOnly style={inputStyle} />
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item
//               label="Price"
//               name="price"
//               rules={[{ required: true, message: "Please input the price!" }]}
//             >
//               <Input type="number" min={1} style={inputStyle} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Form.Item
//           label="Upload Images"
//           rules={[
//             { required: true, message: "Please upload at least one image!" },
//           ]}
//         >
//           <Upload
//             listType="picture-card"
//             fileList={fileList}
//             onChange={handleUploadChange}
//             onPreview={handlePreview}
//             beforeUpload={() => false}
//             multiple
//           >
//             {fileList.length >= 8 ? null : (
//               <Button icon={<UploadOutlined />}>Upload</Button>
//             )}
//           </Upload>
//         </Form.Item>

//         <Form.Item
//           label="Description"
//           name="description"
//           rules={[{ required: true, message: "Please provide a description!" }]}
//         >
//           <Input.TextArea style={inputStyle} />
//         </Form.Item>

//         <Form.Item>
//           <Button type="primary" htmlType="submit" block>
//             Submit
//           </Button>
//         </Form.Item>
//       </Form>

//       <Modal
//         open={previewVisible}
//         title={previewTitle}
//         footer={null}
//         onCancel={() => setPreviewVisible(false)}
//       >
//         <img alt="preview" style={{ width: "100%" }} src={previewImage} />
//       </Modal>

//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={6000}
//         onClose={handleSnackbarClose}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity={snackbarSeverity}
//           sx={{ width: "100%" }}
//         >
//           {snackbarMessage}
//         </Alert>
//       </Snackbar>
//     </div>
//     <Footer />
//     </>
//   );
// };

// export default StonepostForm;
