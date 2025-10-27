var app = angular.module('employeeApp', []);

// Custom Filter for Search + Department
app.filter('employeeFilter', function() {
  return function(items, searchTerm, department) {
    if (!items) return [];
    return items.filter(function(emp) {
      let matchesSearch = !searchTerm ||
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase());
      let matchesDept = !department || emp.department === department;
      return matchesSearch && matchesDept;
    });
  };
});

app.controller('EmployeeController', function($scope, $http) {
  $scope.employees = [];
  $scope.searchTerm = '';
  $scope.selectedDepartment = '';
  $scope.departments = [];
  $scope.currentPage = 1;
  $scope.pageSize = 6;
  $scope.sortKey = 'name';
  $scope.reverseSort = false;

  // Fetch employee data
  $http.get('employees.json').then(function(response) {
    $scope.employees = response.data;
    // Populate department list
    $scope.departments = [...new Set($scope.employees.map(e => e.department))];
  });

  // Pagination
  $scope.totalPages = function() {
    return Math.ceil($scope.employees.length / $scope.pageSize);
  };
  $scope.nextPage = function() {
    if ($scope.currentPage < $scope.totalPages()) $scope.currentPage++;
  };
  $scope.prevPage = function() {
    if ($scope.currentPage > 1) $scope.currentPage--;
  };

  // Sorting
  $scope.toggleSort = function(key) {
    if ($scope.sortKey === key) {
      $scope.reverseSort = !$scope.reverseSort;
    } else {
      $scope.sortKey = key;
      $scope.reverseSort = false;
    }
  };

  // Employee Modal
  $scope.showDetails = function(emp) {
    $scope.selectedEmployee = emp;
  };
  $scope.closeModal = function() {
    $scope.selectedEmployee = null;
  };
});
