package com.example.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Trainer {
	
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name="tId")
	    private Long tId;          // Trainer ID
	    private String name;      // Trainer Name
	    private String email;
	    private String phone;
	    private String subject;
	    private String address;
	
	    public Trainer() {}

	    public Trainer(String name, String email, String phone, String subject, String address) {
	        this.name = name;
	        this.email = email;
	        this.phone = phone;
	        this.subject = subject;
	        this.address = address;
	    }

	    // Getters and Setters
	    public Long getId() { return tId; }
	    public void setId(Long id) { this.tId = id; }

	    public String getName() { return name; }
	    public void setName(String name) { this.name = name; }

	    public String getEmail() { return email; }
	    public void setEmail(String email) { this.email = email; }

	    public String getPhone() { return phone; }
	    public void setPhone(String phone) { this.phone = phone; }
	    
	    public String getSubject() { return subject; }
	    public void setSubject(String subject) { this.subject = subject; }

	    public String getAddress() { return address; }
	    public void setAddress(String address) { this.address = address; }
	    
}
