// import React, { useState, useEffect } from "react";
// import axios from "axios";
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
//   Slider,
// } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import config from "../../../config";
// import Snackbar from "@mui/material/Snackbar";
// import Alert from "@mui/material/Alert";
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;
// const { Option } = Select;

// const SandpostForm = () => {
//   const [form] = Form.useForm();

//   const [formData, setFormData] = useState({
//     userId: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//     sandType: "Gravel",
//     quantity: "1 Unit",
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

//   const handleChange = (changedValues) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       ...changedValues,
//     }));
//   };

//   const handleImageChange = ({ fileList }) => {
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

//   const handleRemoveImage = (index) => {
//     setFileList((prevList) => {
//       const newList = prevList.filter((_, i) => i !== index);
//       return newList;
//     });
//     setFormData((prevData) => {
//       const newImages = prevData.images.filter((_, i) => i !== index);
//       return {
//         ...prevData,
//         images: newImages,
//       };
//     });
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
//     formDataToSend.append("sandType", values.sandType);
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
//     try {
//       const response = await axios.post(
//         `${config.apiURL}/sandRoute/sand`, 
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
//       setFileList([]);
//       form.resetFields();
//     } catch (error) {
//       setSnackbarMessage("Error submitting form. Please try again.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       console.error("Error submitting form:", error);
//     }
//   };
  

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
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
//       style={{ width: "80%", maxWidth: "1200px", margin: "0 auto",marginTop:"100px",marginBottom:"50px" }}
//     >
//       <Title
//         level={1}
//         style={{
//           textAlign: "center",
//           marginBottom: "20px",
//           fontWeight: "700",
//         }}
//       >
//         Sand Seller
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
//               <Input type="name" style={inputStyle} readOnly />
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
//               rules={[
//                 { required: true, message: "Please input your phone number!" },
//               ]}
//             >
//               <Input type="tel" style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>
//          {/* State, District, and City Selectors */}
//          <Row gutter={16}>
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

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Sand Type"
//               name="sandType"
//               rules={[
//                 { required: true, message: "Please select a sand type!" },
//               ]}
//             >
//               <Select
//                 value={formData.sandType}
//                 onChange={(value) => handleChange({ sandType: value })}
//               >
//                 {[
//                   "Gravel",
//                   "Fine Sand",
//                   "Coarse Sand",
//                   "Utility Sand",
//                   "Fill Sand",
//                   "River Sand",
//                   "M-Sand",
//                   "P-Sand",
//                   "Concrete Sand",
//                   "Pit Sand",
//                   "Artificial Sand",
//                   "Granite Sand",
//                 ].map((sandType) => (
//                   <Option key={sandType} value={sandType}>
//                     {sandType}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item label="Quantity" name="quantity">
//               <Input value={formData.quantity} style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Price"
//               name="price"
//               rules={[{ required: true, message: "Please input the price!" }]}
//             >
//               <Input type="number" style={inputStyle} min={1} />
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
//             onChange={handleImageChange}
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
//           <Input.TextArea />
//         </Form.Item>

//         <Form.Item>
//           <Button type="primary" htmlType="submit" block>
//             Submit
//           </Button>
//         </Form.Item>
//       </Form>

//       {/* Modal for Image Preview */}
//       <Modal
//         open={previewVisible}
//         title={previewTitle}
//         footer={null}
//         onCancel={() => setPreviewVisible(false)}
//       >
//         <img alt="preview" style={{ width: "100%" }} src={previewImage} />
//       </Modal>

//       {/* Snackbar for feedback messages */}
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

// export default SandpostForm;
