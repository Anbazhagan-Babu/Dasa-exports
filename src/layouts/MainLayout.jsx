const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 
        This is a legacy file created to clear your IDE warnings.
        The actual MainLayout is located at src/components/layout/MainLayout.jsx
      */}
      <main className="grow">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
