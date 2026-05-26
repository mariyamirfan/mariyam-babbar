import Time "mo:core/Time";
import List "mo:core/List";

actor {

  public type ContactMessage = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Int;
  };

  let messages = List.empty<ContactMessage>();

  public func storeContactMessage(name : Text, email : Text, subject : Text, message : Text) : async () {
    messages.add({
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    });
  };

  public query func getContactMessages() : async [ContactMessage] {
    messages.toArray();
  };

}
