"use client";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { Mail, Lock, Eye, LogIn, Leaf, EyeOff, User, MapPin, UploadCloud, CheckCircle2 } from "lucide-react";
import styles from "./login.module.css";
import React, { useState, useRef } from "react";

export default function LoginPage() {
  const router = useRouter();
  const setRole = useAppStore((state) => state.setRole);
  
  // View states
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Registration form states
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);
  const [selectedRole, setSelectedRole] = useState<"farmer" | "buyer" | "both">("farmer");

  // Input refs for file dialogs
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isRegister) {
      // Set role for demo (if "both", default to farmer)
      setRole(selectedRole === "both" ? "farmer" : selectedRole);
    } else {
      // Default to farmer for demo login purposes
      setRole("farmer");
    }
    
    router.push("/home");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isFront: boolean) => {
     if (e.target.files && e.target.files[0]) {
        if (isFront) setIdFront(e.target.files[0]);
        else setIdBack(e.target.files[0]);
     }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.overlay}></div>
      
      <div className={styles.loginCard}>
        {/* Left Side */}
        <div className={styles.leftPanel}>
          <div className={styles.logo}>
            <Leaf size={20} className={styles.logoIcon}/>
            <span>KẾT NỐI XANH</span>
          </div>
          <div className={styles.leftContent}>
            <h1>Chào mừng bạn<br/>trở lại</h1>
            <p>Đăng nhập để quản lý cửa hàng, trang<br/>trại và theo dõi đơn vị giao dịch của<br/>bạn.</p>
          </div>
        </div>

        {/* Right Side */}
        <div className={styles.rightPanel}>
          <div className={styles.rightPanelWrapper}>
            <div className={styles.formHeader}>
              <h2>{isRegister ? "Đăng ký tài khoản" : "Đăng nhập"}</h2>
              <p>{isRegister ? "Vui lòng nhập đầy đủ thông tin bên dưới." : "Vui lòng nhập thông tin tài khoản của bạn."}</p>
            </div>

            <form onSubmit={handleAuth} className={styles.form}>
              
              {isRegister && (
                <>
                  <div className={styles.formGroup}>
                    <label>Họ Tên</label>
                    <div className={styles.inputWrapper}>
                      <User size={18} className={styles.inputIcon} />
                      <input 
                        type="text" 
                        placeholder="Nguyễn Văn A" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required={isRegister}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Địa chỉ thường trú</label>
                    <div className={styles.inputWrapper}>
                      <MapPin size={18} className={styles.inputIcon} />
                      <input 
                        type="text" 
                        placeholder="Số nhà, đường, phường, quận..." 
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required={isRegister}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Tải lên CCCD (Mặt trước & Mặt sau) <span style={{color: '#ef4444'}}>*</span></label>
                    <div className={styles.uploadGrid}>
                      <div 
                        className={`${styles.uploadBox} ${idFront ? styles.active : ''}`}
                        onClick={() => frontInputRef.current?.click()}
                      >
                         <input type="file" ref={frontInputRef} className={styles.hiddenInput} accept="image/*" onChange={(e) => handleFileChange(e, true)}/>
                         {idFront ? <CheckCircle2 size={24} className={styles.uploadIcon}/> : <UploadCloud size={24} className={styles.uploadIcon}/>}
                         <span className={styles.uploadText}>{idFront ? "Đã chọn mặt trước" : "Mặt trước"}</span>
                      </div>
                      <div 
                        className={`${styles.uploadBox} ${idBack ? styles.active : ''}`}
                        onClick={() => backInputRef.current?.click()}
                      >
                         <input type="file" ref={backInputRef} className={styles.hiddenInput} accept="image/*" onChange={(e) => handleFileChange(e, false)}/>
                         {idBack ? <CheckCircle2 size={24} className={styles.uploadIcon}/> : <UploadCloud size={24} className={styles.uploadIcon}/>}
                         <span className={styles.uploadText}>{idBack ? "Đã chọn mặt sau" : "Mặt sau"}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                     <label>Vai trò hệ thống</label>
                     <div className={styles.roleGroup}>
                        <div className={`${styles.roleOption} ${selectedRole === 'farmer' ? styles.active : ''}`} onClick={() => setSelectedRole('farmer')}>Nông dân</div>
                        <div className={`${styles.roleOption} ${selectedRole === 'buyer' ? styles.active : ''}`} onClick={() => setSelectedRole('buyer')}>Người mua</div>
                        <div className={`${styles.roleOption} ${selectedRole === 'both' ? styles.active : ''}`} onClick={() => setSelectedRole('both')}>Cả hai</div>
                     </div>
                  </div>
                </>
              )}

              <div className={styles.formGroup}>
                <label>Email liên hệ</label>
                <div className={styles.inputWrapper}>
                  <Mail size={18} className={styles.inputIcon} />
                  <input 
                    type="email" 
                    placeholder="example@gmail.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <div className={styles.labelRow}>
                  <label>Mật khẩu</label>
                  {!isRegister && <a href="#" className={styles.forgotPassword}>Quên mật khẩu?</a>}
                </div>
                <div className={styles.inputWrapper}>
                  <Lock size={18} className={styles.inputIcon} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                  <div onClick={() => setShowPassword(!showPassword)} className={styles.eyeIcon}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </div>
                </div>
              </div>

              {!isRegister && (
                <div className={styles.checkboxGroup}>
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember">Ghi nhớ đăng nhập</label>
                </div>
              )}

              <button type="submit" className={styles.submitBtn}>
                {isRegister ? "Hoàn Tất Đăng Ký" : "Đăng Nhập"} <LogIn size={18} />
              </button>
            </form>

            <p className={styles.registerLink}>
              {isRegister ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
              <a onClick={() => setIsRegister(!isRegister)}>{isRegister ? "Đăng nhập ngay" : "Đăng ký ngay"}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
