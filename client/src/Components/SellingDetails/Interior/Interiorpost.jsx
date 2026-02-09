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
// import './interior.css';
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;
// const { Option } = Select;

// const InteriorpostForm = () => {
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
//     type: "",
//     products: "",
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

//   // Full type and products map
//   const typeProductsMap = {
//     "Wall & Table Decor": [
//       "Wall prints",
//       "Clocks",
//       "Table lamps",
//       "Art",
//       "Mirrors",
//       "Photo frames",
//       "Books",
//       "Crystals",
//       "Glass sculptures",
//       "Records",
//       "Magazines",
//       "Marble trivets",
//       "Game board",
//       "Decorative bowl or plate",
//       "Juju hat",
//       "Globe",
//       "Cloche",
//       "Coasters",
//     ],
//     "Soft Furnishings": [
//       "Cushions",
//       "Rugs",
//       "Sheepskins",
//       "Throw rugs",
//       "Floor runner",
//     ],
//     Furniture: ["Stool", "Side tables", "Occasional chairs", "Timber decor"],
//     "Storage & Organization": [
//       "Baskets",
//       "Hooks",
//       "Pinboards",
//       "Canisters",
//       "Trays",
//       "Box",
//     ],
//     Lighting: ["Floor lamps", "Candles", "Oil burners", "Candle sticks"],
//     "Plants & Natural Elements": [
//       "Indoor plants",
//       "Dried flowers",
//       "Coral",
//       "Pot stand",
//       "Watering can",
//     ],
//     "Textiles & Accessories": [
//       "Vases",
//       "Macrame",
//       "Cowhide",
//       "Hourglass",
//       "Wick trimmer",
//     ],
//     Tiles: [
//       "Ceramic tiles",
//       "Porcelain tiles",
//       "Mosaic tiles",
//       "Subway tiles",
//       "Terrazzo tiles",
//       "Marble tiles",
//       "Glass tiles",
//       "Patterned tiles",
//       "Encaustic cement tiles",
//       "Hexagonal tiles",
//       "Wood-look tiles",
//       "Natural stone tiles",
//       "Metallic tiles",
//       "3D tiles",
//     ],
//     Paints: [
//       "Matte paint",
//       "Satin paint",
//       "Gloss paint",
//       "Eggshell paint",
//       "Chalk paint",
//       "Textured paint",
//       "Metallic paint",
//       "Eco-friendly paint",
//       "Accent wall paint",
//       "Pastel paint",
//       "Ombre paint",
//       "Magnetic paint",
//       "Chalkboard paint",
//       "Ceiling paint",
//       "Glow-in-the-dark paint",
//     ],
//     "False Ceiling (Parceiling) Products": [
//       "Gypsum ceiling",
//       "POP ceiling",
//       "Wooden ceiling panels",
//       "PVC ceiling panels",
//       "Metal ceiling panels",
//       "Glass ceiling panels",
//       "Fabric ceilings",
//       "Coffered ceilings",
//       "Acoustic ceiling tiles",
//       "Stretch ceiling",
//       "Plastic ceilings",
//       "Mineral fiber ceilings",
//       "LED light ceiling panels",
//       "Tin ceiling tiles",
//       "Mirror ceiling panels",
//     ],
//     "Bathroom Products": [
//       "Wash basin",
//       "Bathtub",
//       "Shower head",
//       "Toilet",
//       "Bathroom vanity",
//       "Towel rack",
//       "Soap dispenser",
//       "Toilet paper holder",
//       "Bathroom mirror",
//       "Shower curtain",
//       "Bath mat",
//       "Shower caddy",
//       "Towel hooks",
//       "Toothbrush holder",
//       "Bathroom storage cabinet",
//     ],
//     "Kitchen Products": [
//       "Kitchen sink",
//       "Cookware",
//       "Cutlery",
//       "Dinnerware",
//       "Kitchen cabinets",
//       "Chopping board",
//       "Dish rack",
//       "Spice rack",
//       "Oven",
//       "Microwave",
//       "Refrigerator",
//       "Kitchen island",
//       "Range hood",
//       "Blender",
//       "Coffee maker",
//       "Toaster",
//       "Utensil holder",
//       "Kitchen towels",
//       "Pantry storage jars",
//       "Knife set",
//       "Measuring cups",
//       "Mixing bowls",
//     ],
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
//     setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf("/") + 1));
//   };

//   const handleSubmit = async (values) => {
//     const formDataToSend = new FormData();
  
//     // Collect basic form values from the form
//     const userId = form.getFieldValue("userId");  // Assuming you're using Ant Design or a similar form library
//     const phoneNumber = form.getFieldValue("phoneNumber");
  
//     // Append basic fields (user info)
//     formDataToSend.append("userId", userId);
//     formDataToSend.append("name", values.name);
//     formDataToSend.append("email", values.email);
//     formDataToSend.append("phoneNumber", phoneNumber);
  
//     // Add new fields (state, district, city)
//     formDataToSend.append("state", formData.selectedStateName);  // Ensure selectedStateName exists in your formData
//     formDataToSend.append("district", formData.selectedDistrictName);  // Ensure selectedDistrictName exists
//     formDataToSend.append("city", formData.selectedCityName);  // Ensure selectedCityName exists
  
//     // Handle 'type' and ensure it's not undefined
//     const type = values.type || 'Default Type'; // Fallback if 'type' is undefined
//     formDataToSend.append("type", type);
  
//     // Ensure 'products' field is populated if 'type' is selected
//     formDataToSend.append("products", values.products || 'Default Product');  // Handle if products are not selected
  
//     // Add other form fields (price, description)
//     formDataToSend.append("price", values.price);
//     formDataToSend.append("description", values.description);
  
//     // Add images (if available)
//     if (fileList && fileList.length > 0) {
//       fileList.forEach((file) => {
//         formDataToSend.append("images", file.originFileObj);  // Append each image file
//       });
//     } else {
//       setSnackbarMessage("Please upload at least one image.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return;  // If no images are selected, prevent submission
//     }
  
//     // Submit the data using axios
//     try {
//       const response = await axios.post(
//         `${config.apiURL}/interiorRoute/interior`,  // Your API endpoint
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
  
//       // Reset form data and file list after successful submission
//       setFileList([]);
//       form.resetFields();
  
//       // Optionally clear formData state to reset the form state
//       setFormData({
//         userId: "",
//         name: "",
//         email: "",
//         phoneNumber: "",
//         sellerAddress: "",
//         type: "",
//         products: "",
//         price: "",
//         images: [],
//         description: "",
//       });
  
//       form.setFieldsValue({
//         userId: "",
//         name: "",
//         email: "",
//         phoneNumber: "",
//         sellerAddress: "",
//         type: "",
//         products: "",
//         price: "",
//         description: "",
//       });
  
//     } catch (error) {
//       setSnackbarMessage("Error submitting form. Please try again.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       console.error("Error submitting form:", error);  // Log the error for debugging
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
//       <Navbar />
//       <div className="container" style={{ marginTop: "100px", marginBottom: "50px" }}>
//         <Title className="title" level={1}>
//           Interior Products Seller
//         </Title>
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleSubmit}
//           onValuesChange={handleChange}
//           initialValues={formData}
//         >
//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Name" name="name" rules={[{ required: true, message: "Please input your name!" }]}>
//                 <Input style={inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Email ID" name="email" rules={[{ required: true, message: "Please input your email!" }]}>
//                 <Input type="email" style={inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Phone Number" name="phoneNumber" rules={[{ required: true, message: "Please input your phone number!" }]}>
//                 <Input type="tel" style={inputStyle} readOnly />
//               </Form.Item>
//             </Col>
//           </Row>

//           {/* State, District, and City Selectors */}
//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item label="State" name="selectedStateId" required>
//                 <Select
//                   value={formData.selectedStateId}
//                   onChange={(value) => {
//                     const selectedState = states.find((state) => state.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedStateId: selectedState ? selectedState.id : "",
//                       selectedStateName: selectedState ? selectedState.name : "",
//                       selectedDistrictId: "", // reset district
//                       selectedCityId: "", // reset city
//                     }));
//                   }}
//                   style={inputStyle}
//                 >
//                   {states.map((state) => (
//                     <Option key={state.id} value={state.id}>
//                       {state.name}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>

//             <Col span={12}>
//               <Form.Item label="District" name="selectedDistrictId" required>
//                 <Select
//                   value={formData.selectedDistrictId}
//                   onChange={(value) => {
//                     const selectedDistrict = districts.find((district) => district.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedDistrictId: selectedDistrict ? selectedDistrict.id : "",
//                       selectedDistrictName: selectedDistrict ? selectedDistrict.name : "",
//                       selectedCityId: "", // reset city
//                     }));
//                   }}
//                   style={inputStyle}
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

//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item label="City" name="selectedCityId" required>
//                 <Select
//                   value={formData.selectedCityId}
//                   onChange={(value) => {
//                     const selectedCity = cities.find((city) => city.id === value);
//                     setFormData((prev) => ({
//                       ...prev,
//                       selectedCityId: selectedCity ? selectedCity.id : "",
//                       selectedCityName: selectedCity ? selectedCity.name : "",
//                     }));
//                   }}
//                   style={inputStyle}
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

//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Type" name="type" rules={[{ required: true, message: "Please select a type!" }]}>
//                 <Select
//                   value={formData.type}  // Ensure formData.type is used here for controlled component behavior
//                   onChange={(value) => handleChange({ type: value, products: "" })} // Assuming handleChange updates formData correctly
//                   style={inputStyle}
//                 >
//                   {Object.keys(typeProductsMap).map((type) => (
//                     <Option key={type} value={type}>
//                       {type}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>

//             <Col xs={24} sm={12}>
//               <Form.Item label="Products" name="products" rules={[{ required: true, message: "Please select a product!" }]}>
//                 <Select
//                   value={formData.products}
//                   onChange={(value) => handleChange({ products: value })}
//                   style={inputStyle}
//                 >
//                   {(typeProductsMap[formData.type] || []).map((product) => (
//                     <Option key={product} value={product}>
//                       {product}
//                     </Option>
//                   ))}
//                 </Select>
//               </Form.Item>
//             </Col>
//           </Row>

//           <Row gutter={[16, 16]}>
//             <Col xs={24} sm={12}>
//               <Form.Item label="Price" name="price" rules={[{ required: true, message: "Please input the price!" }]}>
//                 <Input type="number" min={1} style={inputStyle} />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item
//             label="Upload Images"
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
//               {fileList.length >= 8 ? null : (
//                 <Button icon={<UploadOutlined />}>Upload</Button>
//               )}
//             </Upload>
//           </Form.Item>

//           <Form.Item
//             label="Description"
//             name="description"
//             rules={[{ required: true, message: "Please provide a description!" }]}
//           >
//             <Input.TextArea style={inputStyle} />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block>
//               Submit
//             </Button>
//           </Form.Item>
//         </Form>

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
//           onClose={() => setSnackbarOpen(false)}
//         >
//           <Alert
//             onClose={() => setSnackbarOpen(false)}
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

// export default InteriorpostForm;
