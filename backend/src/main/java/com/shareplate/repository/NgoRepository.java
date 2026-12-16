package com.shareplate.repository;
import com.shareplate.model.Ngo; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface NgoRepository extends JpaRepository<Ngo,Long>{List<Ngo> findByCityIgnoreCase(String city);}
