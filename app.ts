import 'source-map-support/register'

import Homey from 'homey';

module.exports = class Joulo extends Homey.App {

  /**
   * onInit is called when the app is initialized.
   */
  async onInit() {
    this.log('Joulo has been initialized');
  }

}
