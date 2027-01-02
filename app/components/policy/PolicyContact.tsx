const PolicyContact = () => {
  return (
    <aside className="border-t-2 border-foreground pt-6">
      <h2 className="text-2xl font-semibold">
        Questions About Our Policies?
      </h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        If you have any questions about these terms and policies, please contact us at{" "}
        <a href="mailto:support@channex.io" className="text-link">
          support@channex.io
        </a>
        . Formal notices under the Customer Agreement must also be sent to that address.
      </p>
    </aside>
  );
};

export default PolicyContact;
