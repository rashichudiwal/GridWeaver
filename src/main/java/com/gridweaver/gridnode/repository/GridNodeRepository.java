package com.gridweaver.gridnode.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gridweaver.gridnode.model.GridNode;
import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Optional;

public interface GridNodeRepository extends JpaRepository<GridNode, Long> {

	Optional<GridNode> findByNodeName(String nodeName);
	
	@Query("SELECT n FROM GridNode n WHERE LOWER(n.nodeName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(n.location) LIKE LOWER(CONCAT('%', :keyword, '%'))")
	List<GridNode> searchNodes(@Param("keyword") String keyword);
	
	List<GridNode> findByStatusIgnoreCase(String status);
	
	Page<GridNode> findAll(Pageable pageable);
}
