import { View } from './view';

export class Router {
  private views: Map<string, View> = new Map();
  private currentView: View | null = null;

  register(name: string, view: View) {
    this.views.set(name, view);
  }

  // Switch to a view and optionally pass data to it
  switch(name: string, data?: any) {
    if (this.currentView) {
      this.currentView.hide();
    }
    
    const view = this.views.get(name);
    if (view) {
      view.show();
      view.onShow(data);
      this.currentView = view;
    } else {
      console.warn(`View '${name}' not found in Router.`);
    }
  }
  
  // Helper if we need to access the active view directly
  getCurrent(): View | null {
    return this.currentView;
  }
  
  // Helper to get a view by name (for specific updates like HUD)
  getView<T extends View>(name: string): T | undefined {
      return this.views.get(name) as T;
  }
}
