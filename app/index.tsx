import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons'


const index = () => {
  return (
    <View style={style.container}>

      <View style={style.CreateAccountContainer}>
        <Text style={style.createAccText}>Create your {"\n"}Account</Text>
      </View>

      <View style={style.inputAccContainer}>
        <TextInput
          style={style.inputText}
          placeholder='Full Name'
        /> 

        <TextInput
          style={style.inputText}
          placeholder='Email Address'
          keyboardType='email-address'
        /> 

        <View style={style.passwordContainer}>
          <TextInput
            placeholder='Password' 
            secureTextEntry={true}
          />
          <FontAwesome 
            name="eye"
            size={20}
            color="blank"
          />
        </View>

        <View style={{width: "80%"}}>
          <TouchableOpacity>
            <Text style={style.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={style.signInButton}>
          <Text style={style.buttonText}>Sign Up</Text>
        </TouchableOpacity> 

        <View style={style.logoContainer}>

          <TouchableOpacity>
            <View style={style.imageLogoContainer}>
              <Image
                source={require('../assets/googleLogo.png')}
                style={{ width: 36, height: 36 }}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity>
            <View style={style.imageLogoContainer}>
              <Image
                source={require('../assets/appleLogo.png')}
                style={{ width: 36, height: 36 }}
              />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity>
            <View style={style.imageLogoContainer}>
              <Image
                source={require('../assets/faceBookLogo.png')}
                style={{ width: 36, height: 36 }}
              />
            </View>
          </TouchableOpacity>


        </View>

        <View style={{marginTop: 30, flexDirection: "row"}}>
          <Text style={{fontSize: 14}}>Already have an Account? {" "}</Text>

          <TouchableOpacity>
            <Text style={{color: "#99744A"}}>Log in</Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  )
}

const style = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#a0744c"
  },

  CreateAccountContainer:{
   //blank
  },

  createAccText:{
    color: "#DBC2A6",
    fontSize: 32,
    fontFamily: "Poppins",
    marginTop: 100,
    marginLeft: 50,
    marginBottom: 100
  },

  inputAccContainer:{
    width: "100%",
    height: "100%",
    backgroundColor: "#DBC2A6",
    borderRadius: 50,
    display: "flex",
    alignItems: "center"
  },

  inputText:{
    backgroundColor: "#D9D9D9", 
    fontFamily: "Poppins",
    fontSize: 16,
    color: "#000",             // black text
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 50,
    width: "80%",
    marginTop: 15
  },

  passwordContainer: {
    backgroundColor: "#D9D9D9",
    flexDirection: "row",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    alignItems: "center", 
    fontFamily: "Poppins",
    height: 50,
    borderRadius: 50,
    width: "80%",
    marginTop: 15

  },

  forgotText: {
    fontFamily: "Poppins",
    fontSize: 12, 
    color: "#000000",
    marginTop: 10,
    alignSelf: "flex-end" 
  },

  signInButton: {
    fontFamily: "Poppins",
    backgroundColor: "#99744A",
    borderRadius: 50,
    height: 50,
    width: "80%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50
  },

  buttonText:{
    color: "#414A37",
    fontSize: 24,
    fontFamily: "Poppins",
    fontWeight: "medium"
  },

  logoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 65,
    width: "80%",
    marginTop: 60
  }, 

  imageLogoContainer: {
    width: 56,
    height: 56,
    backgroundColor: "rgba(65, 74, 55, 0.1)" ,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10
  }
})

export default index