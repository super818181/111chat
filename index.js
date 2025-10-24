function GetQueryHash(name) {
            let hash = window.location.hash;
            if (hash != '') {
                var query = hash.split('?')[1];

            } else {
                var query = window.location.search.substr(1);

            }
            if (query != null) {
                var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
                var r = query.match(reg);
                if (r != null) {
                    return unescape(r[2]);
                }
            }
            return null
        }

        var code = GetQueryHash("code");
        let token = window.localStorage.getItem('token');
        let chat_token = window.localStorage.getItem('chat_token');
        if (!chat_token) {
            var return_url = window.location.href;
            window.localStorage.removeItem('return_url');
            window.localStorage.setItem('return_url', window.location.href);
            if (DynLoading.isWeiXin()) {
                if (code) {
                    chat_token = "{$token}";
                    if (chat_token != "{$token}") {
                        window.localStorage.setItem('token', chat_token);                        
                        window.localStorage.setItem('chat_token', chat_token);
                    }
                } else {
                    //window.location.href = "http://" + window.location.host + '/login.html';
                    DynLoading.gotoWx();
                    //DynLoading.goto('login');
                }
            } else {
                window.location.href = "http://" + window.location.host + '/login.html';
            }
        }
        if (chat_token) {
            var chat_adr = _wip + ':' + _wport;  //12
            var req_url = BaseUrl + '/chat1/index?tk=' + chat_token;
            if (chat_token == '{$token}' && code) {
                req_url = BaseUrl + '/chat1/index?code=' + code;
            }
            var obj = DynLoading.hall(req_url);
            if (obj.result != 0) {
                alert(obj.result_message);
                var return_url = window.location.href;
                console.log(return_url);
                window.location.href = "http://" + window.location.host;
            }
            if (code && obj.data.tk != "") {
                token = obj.data.tk;
                window.localStorage.setItem('token', obj.data.tk);
                window.localStorage.setItem('chat_token', obj.data.tk);
            }
        }
        var phpVhref = 'http://' + chat_adr + '/';
        var phpBrowser = '';
        var phpIsWx = '0';
        var phpIsXl = '0';
        var phpWxPort = '20010';
        var wsHost = "ws://" + _wip + ":" + _wport + "/" + obj.data.gt + "/" + obj.data.dkey;
        var baseUrl = '/';
        var hallName = 'chat';
        var phpBrowser = '';
        var phpWxUrl = './';
        var phpWxIp = 'ws://' + chat_adr;
        var PhpAurl = './';
        var baseUrl = './';
        var oosUrl = 'http://x-chat.oss-cn-hangzhou.aliyuncs.com/chat3/';
        var wxConfig = '{"debug":false,"beta":false,"jsApiList":["startRecord","stopRecord","onVoiceRecordEnd","playVoice","pauseVoice","stopVoice","onVoicePlayEnd","uploadVoice","downloadVoice"],"appId":"wx6d62309386e8bf3b","nonceStr":"wajxlxgUE3","timestamp":1585164328,"url":"http:\/\/wx.wechat.com\/chat\/room?mid=228","signature":"60a66592468ee0dbf5c2ae3ef4c0bd633a46eff9"}';
        document.addEventListener('WeixinJSBridgeReady', function onBridgeReady() {
            WeixinJSBridge.call('hideOptionMenu');
        });