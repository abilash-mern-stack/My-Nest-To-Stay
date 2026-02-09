// import React, { useState, useEffect } from "react";
// import { Form, Input, Button, Select, Upload, Typography, Modal, Row, Col } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import axios from "axios";
// import Snackbar from "@mui/material/Snackbar";
// import MuiAlert from "@mui/material/Alert";
// import Alert from "@mui/material/Alert";
// import config from "../../../config";
// import "./woodpost.css";
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;
// const { Option } = Select;

// const WoodpostForm = () => {
//   const [form] = Form.useForm();

//   const [formData, setFormData] = useState({
//     userId: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//     wood: "Plywood",
//     thickness: "",
//     quantityType: "Piece",
//     quantity: "1 Piece",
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
//         } else {
//           setStates([]);
//         }
//       } catch (error) {
//         console.error("Failed to fetch states:", error);
//         setStates([]);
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
//           } else {
//             setDistricts([]);
//           }
//           setCities([]); // Reset cities when state changes
//         } catch (error) {
//           console.error("Failed to fetch districts:", error);
//           setDistricts([]);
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
//           } else {
//             setCities([]);
//           }
//         } catch (error) {
//           console.error("Failed to fetch cities:", error);
//           setCities([]);
//         }
//       };
//       fetchCities();
//     }
//   }, [formData.selectedDistrictId]);

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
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
//     setPreviewImage(file.preview);
//     setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf("/") + 1));
//     setPreviewVisible(true);
//   };

//   const handleSubmit = (values) => {
//     const formDataToSend = new FormData();
//     const userId = form.getFieldValue("userId");
//     const phoneNumber = form.getFieldValue("phoneNumber");

//     formDataToSend.append("userId", userId);
//     formDataToSend.append("name", values.name);
//     formDataToSend.append("email", values.email);
//     formDataToSend.append("phoneNumber", phoneNumber);
//     formDataToSend.append("state", formData.selectedStateName);
//     formDataToSend.append("district", formData.selectedDistrictName);
//     formDataToSend.append("city", formData.selectedCityName);
//     formDataToSend.append("wood", values.wood);
//     formDataToSend.append("thickness", values.thickness);
//     formDataToSend.append("quantityType", values.quantityType);
//     formDataToSend.append("quantity", values.quantity);
//     formDataToSend.append("price", values.price);
//     formDataToSend.append("description", values.description);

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

//     axios.post("http://localhost:2002/woodRoute/wood", formDataToSend)
//       .then((response) => {
//         setSnackbarMessage("Form submitted successfully!");
//         setSnackbarSeverity("success");
//         setSnackbarOpen(true);
//         setFileList([]);
//         form.resetFields();
//       })
//       .catch((error) => {
//         setSnackbarMessage("Error submitting form.");
//         setSnackbarSeverity("error");
//         setSnackbarOpen(true);
//       });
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
//       <div className="woodpost-form-container">
//         <Title level={1} className="woodpost-form-title">
//           Wood Seller
//         </Title>

//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleSubmit}
//           initialValues={formData}
//         >
//           {/* User Information Row */}
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Name"
//                 name="name"
//                 className="woodpost-form-item"
//                 rules={[{ required: true, message: "Please input your name!" }]}
//               >
//                 <Input className="woodpost-form-input" readOnly />
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Email ID"
//                 name="email"
//                 className="woodpost-form-item"
//                 rules={[{ required: true, message: "Please input your email!" }]}
//               >
//                 <Input className="woodpost-form-input" readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* Phone Number Row */}
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Phone Number"
//                 name="phoneNumber"
//                 className="woodpost-form-item"
//                 rules={[{ required: true, message: "Please input your phone number!" }]}
//               >
//                 <Input className="woodpost-form-input" readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* Location Selectors */}
//           <Row gutter={[16, 16]}>
//             <Col xs={27} sm={12}>
//               <Form.Item label="State" name="selectedStateId" required>
//                 <Select style={{height:"48px"}}
//                   value={formData.selectedStateId}
//                   onChange={(value) => {
//                     const selectedState = states.find((state) => state.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedStateId: selectedState ? selectedState.id : "",
//                       selectedStateName: selectedState ? selectedState.name : "",
//                       selectedDistrictId: "",
//                       selectedDistrictName: "",
//                       selectedCityId: "",
//                       selectedCityName: "",
//                     }));
//                   }}
//                   className="woodpost-form-select"
//                 >
//                   {states.map((state) => (
//                     <Option key={state.id} value={state.id}>
//                       {state.name}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>

//             <Col xs={24} sm={12}>
//               <Form.Item label="District" name="selectedDistrictId" required>
//                 <Select style={{height:"48px"}}
//                   value={formData.selectedDistrictId}
//                   onChange={(value) => {
//                     const selectedDistrict = districts.find((district) => district.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedDistrictId: selectedDistrict ? selectedDistrict.id : "",
//                       selectedDistrictName: selectedDistrict ? selectedDistrict.name : "",
//                       selectedCityId: "",
//                       selectedCityName: "",
//                     }));
//                   }}
//                   className="woodpost-form-select"
//                   disabled={!formData.selectedStateId}
//                 >
//                   {districts.map((district) => (
//                     <Option key={district.id} value={district.id}>
//                       {district.name}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* City Selector */}
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item label="City" name="selectedCityId" required>
//                 <Select style={{height:"48px"}}
//                   value={formData.selectedCityId}
//                   onChange={(value) => {
//                     const selectedCity = cities.find((city) => city.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedCityId: selectedCity ? selectedCity.id : "",
//                       selectedCityName: selectedCity ? selectedCity.name : "",
//                     }));
//                   }}
//                   className="woodpost-form-select"
//                   disabled={!formData.selectedDistrictId}
//                 >
//                   {cities.map((city) => (
//                     <Option key={city.id} value={city.id}>
//                       {city.name}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* Product Information */}
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Wood"
//                 name="wood"
//                 rules={[{ required: true, message: "Please select the wood type!" }]}
//               >
//                 <Select style={{height:"48px"}}
//                   value={formData.wood}
//                   onChange={(value) => setFormData((prev) => ({ ...prev, wood: value }))}
//                   className="woodpost-form-select"
//                 >
//                   {["Plywood", "Bamboo", "Redwood", "Pine Wood", "Cedar Wood", "Spruce Wood", "Ash", "Birch", "Poplar", "Firwood", "Hemlock Timber", "Teak Wood", "Oak Wood", "Maple Wood", "Cherry Wood", "Walnut Wood", "Beech Wood", "Mahogany", "Mango Wood", "Sal Wood", "Laminated Veneer Lumber", "Hardboard/High-Density Fiberboard", "Medium-Density Fiberboard (MDF)"].map((wood) => (
//                     <Option key={wood} value={wood}>
//                       {wood}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Thickness (in mm)"
//                 name="thickness"
//                 rules={[{ required: true, message: "Please input the thickness!" }]}
//               >
//                 <Input type="number" className="woodpost-form-input" />
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* Quantity and Price */}
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item
//                 label="Quantity Type"
//                 name="quantityType"
//                 rules={[{ required: true, message: "Please select the quantity type!" }]}
//               >
//                 <Select style={{height:"48px"}}
//                   value={formData.quantityType}
//                   onChange={(value) => setFormData((prev) => ({ ...prev, quantityType: value }))}
//                   className="woodpost-form-select"
//                 >
//                   {["Piece", "Kg", "Sq ft", "Cubic feet", "Tonne"].map((quantityType) => (
//                     <Option key={quantityType} value={quantityType}>
//                       {quantityType}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Quantity" name="quantity" className="woodpost-form-item">
//                 <Input value={formData.quantity} readOnly className="woodpost-form-input" />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item label="Price" name="price" rules={[{ required: true, message: "Please input the price!" }]}>
//             <Input type="number" min={1} className="woodpost-form-input" />
//           </Form.Item>

//           {/* Image Upload */}
//           <Form.Item label="Upload Images" className="woodpost-form-item" rules={[{ required: true, message: "Please upload at least one image!" }]}>
//             <Upload
//               listType="picture-card"
//               fileList={fileList}
//               onChange={handleUploadChange}
//               onPreview={handlePreview}
//               beforeUpload={() => false}
//               multiple
//             >
//               {fileList.length >= 8 ? null : <Button icon={<UploadOutlined />}>Upload</Button>}
//             </Upload>
//           </Form.Item>

//           {/* Description */}
//           <Form.Item label="Description" name="description" rules={[{ required: true, message: "Please provide a description!" }]}>
//             <Input.TextArea className="woodpost-form-input" />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block className="woodpost-form-button">
//               Submit
//             </Button>
//           </Form.Item>
//         </Form>

//         {/* Modal Preview */}
//         <Modal
//           visible={previewVisible}
//           title={previewTitle}
//           footer={null}
//           onCancel={() => setPreviewVisible(false)}
//         >
//           <img alt="preview" style={{ width: "100%" }} src={previewImage} />
//         </Modal>

//         {/* Snackbar */}
//         <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleSnackbarClose}>
//           <MuiAlert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: "100%" }}>
//             {snackbarMessage}
//           </MuiAlert>
//         </Snackbar>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default WoodpostForm;