( function( global, factory ) {

	"use strict";

	if ( typeof module === "object" && typeof module.exports === "object" ) {

		module.exports = global.document ?
		
			factory( global, true ) :
			
			function( w ) 
			{
				
				if ( !w.document ) 
				{
					
					throw new Error( "RectJS requires a window with a document" );
					
				}
				
				return factory( w );
				
			};
			
	} 
	else 
	{
		
		factory( global );
		
	}

} )( typeof window !== "undefined" ? window : this, function( window, noGlobal ) {
	
	var RectJSUtils = {
		
		__index: [ ],
		
		__objects: [ ],
		
		index: function( el )
		{
			
			if ( this.__index.indexOf( el ) != -1 )
			{
				
				return this.__index.indexOf( el );
				
			}
			
			var index = this.__index.length;
			
			this.__index[ index ] = el;
			
			return { 'index': index };
			
		},
		
		object: function( el )
		{
			
			var index = this.index( el );
			
			if ( typeof index != "object" )
			{
				
				return this.__objects[ index ];
				
			}
			
			this.__objects[ index.index ] = new RectJSConnect( el );
			
			return this.__objects[ index.index ];
			
		},
		
		query: function( el )
		{
			
			if ( typeof el == "object" )
			{
				
				return [ el ];
				
			}
			
			if ( this.isHTML( el ) )
			{
				
				var wrapper = window.RectJSDom.createElement( "div" );
				
				wrapper.innerHTML = el;
				
				return wrapper.childNodes;
				
			}
			
			return Array.from( window.RectJSDom.querySelectorAll( el ) );
			
		},
		
		isHTML: function( str )
		{
			
			var wrapper = window.RectJSDom.createElement( "div" );
			
			wrapper.innerHTML = str;

			for (var c = wrapper.childNodes, i = c.length; i--; ) 
			{
				
				if (c[i].nodeType == 1) return true; 
				
			}

			return false;
			
		},
		
		DOMEval: function( code )
		{
			
			var script = window.RectJSDom.createElement( "script" );
			
			script.text = code;
			
			window.RectJSDom.head.appendChild( script );
			
			script.parentNode.removeChild( script );
			
		},
		
		extend: function( )
		{
			
			if ( arguments.length == 0 )
			{
				
				return { };
				
			}
			
			if ( arguments.length == 1 )
			{
				
				return Object.assign( arguments[ 0 ] );
				
			}
			
			var obj = Object.assign( arguments[ 0 ] );
			
			for( var k = 1; k < arguments.length; k++ )
			{
				
				for( var o in arguments[ k ] )
				{
					
					obj[ o ] = arguments[ k ][ o ];
					
				}
				
			}
			
			return obj;
			
		}
		
	};
	
	var RectJSConnect = function( el )
	{
		
		this.el = el;
		
		this.o = RectJSUtils.query( el );
		
		var wrapper = window.RectJSDom.createElement( "div" );
			
		for( var e in wrapper )
		{
			
			if ( e.indexOf( 'on' ) != -1 )
			{
				
				var event = e.replace( 'on', '' );
				
				this[ event ] = function( event, callback )
				{
					
					this.o.forEach( function( e, n ){
						
						e.addEventListener( event, function( ev ){
							
							this.callback = callback;
							
							this.callback( ev );
							
						});
						
					});
					
				}.bind( this, event );
				
			}
			
		}
		
		return this;
		
	};
	
	window[ 'RectJSDom' ] = document;
	
	var RectJS = function( el, Dom )
	{
		
		if ( typeof Dom != "undefined" && Dom instanceof Document )
		{
			
			window.RectJSDom = Dom;
			
		}
		else
		{
			
			window.RectJSDom = document;
			
		}
		
		if ( RectJSUtils.isHTML( Dom ) )
		{
			
			window.RectJSDom = new DOMParser().parseFromString(Dom, 'text/html');
			
		}
		
		this.el = el;
		
		this.ready = function( callback )
		{
			
			this.callback = callback;
			
			var RectJSReady = function()
			{
				
				this.completed = function( obj )
				{
					
					if ( typeof this[ 'executed' ] == "undefined" )
					{
						
						this[ 'executed' ] = true;
						
						RectJSUtils.query( obj.el ).forEach(function( e, n ){
							
							this.callback( e, n );
							
						}.bind( obj ) );
						
					}
					
					return this;
				}
				
				return this;
				
			};
			
			if ( window.RectJSDom.readyState === "complete" ) 
			{
				
				RectJSUtils.query( this.el ).forEach(function( e, n ){
							
					this.callback( e, n );
					
				}.bind( this ) );
						
			} 
			else 
			{
				
				var RectJSReadyComplete = new RectJSReady( );
				
				window.RectJSDom.addEventListener( "DOMContentLoaded", function(){
					
					RectJSReadyComplete.completed( this );
					
				}.bind( this ) );
				
				window.addEventListener( "load", function(){
					
					RectJSReadyComplete.completed( this );
					
				}.bind( this ) );
				
			}			
			
			return this;
			
		};
		
		if ( typeof this.el != "undefined" )
		{
			
			var obj = RectJSUtils.object( this.el );
			
			for( var o in obj )
			{
				
				this[ o ] = obj[ o ];
				
			}
			
		}
		
		this.o = RectJSUtils.query( this.el );
		
		this.mount = function( el, Dom )
		{
			
			if ( typeof Dom != "undefined" && Dom instanceof Document )
			{
				
				window.RectJSDom = Dom;
				
			}
			else
			{
				
				window.RectJSDom = document;
				
			}
			
			if ( RectJSUtils.isHTML( Dom ) )
			{
				
				window.RectJSDom = new DOMParser().parseFromString(Dom, 'text/html');
				
			}
			
			this.el = el;
			
			this.o = RectJSUtils.query( this.el );
			
			var obj = RectJSUtils.object( this.el );
			
			for( var o in obj )
			{
				
				this[ o ] = obj[ o ];
				
			}
			
			this.pluginInit( );
			
			return this;
			
		};
		
		this.unmount = function()
		{
			
			this.el = null;
			
			var obj = new RectJS( this.el );
			
			for( var o in obj )
			{
				
				this[ o ] = obj[ o ];
				
			}
			
			this.o = [ ];
			
			this.pluginInit( );
			
			return this;
			
		};
		
		this.pluginInit = function( )
		{
		
			if ( this.o.length > 0 )
			{
				
				for( var p in RectJS.Plugin )
				{
					
					this[ p ] = function( p ){
						
						var args = arguments;
						
						window[ 'Plugin_Return' ] = [ ];
						
						this.o.forEach( function( p, e, n ){
							
							e[ p ] = RectJS.Plugin[ p ];
							
							if ( args.length > 1 )
							{
								
								var ars = [ ];
								
								for( var k = 2; k < args.length; k++ )
								{
									
									if ( typeof args[ k ] == "string" )
									{
										
										RectJSUtils.DOMEval( " var $ar" + k + " = '" + args[ k ] + "';" );
										
									}
									else if( typeof args[ k ] == "object" )
									{
										
										RectJSUtils.DOMEval( " var $ar" + k + " = " + JSON.stringify( args[ k ] ) + ";" );
										
									}
									else
									{
										
										RectJSUtils.DOMEval( " var $ar" + k + " = " + args[ k ] + ";" );
										
									}
									
									ars[ k - 2 ] = "$ar"+ k;
									
								}
								
								window[ 'Plugin_Object' ] = e;
								
								RectJSUtils.DOMEval( " window[ 'Plugin_Return' ][ " + n + " ] = window[ 'Plugin_Object' ][ '" + p + "' ]( " + ars.join(", ") + " );" );
								
							
							}
							else
							{
								
								window[ 'Plugin_Return' ][ n ] = e[ p ]( );
								
							}
							
						}.bind( this, p ) );
						
						return window[ 'Plugin_Return' ];
						
					}.bind( this, p );
					
				}
				
			}
			else
			{
				for( var p in RectJS.Plugin )
				{
					
					this[ p ] = function( p )
					{
						
						var ars = [ ];
								
						for( var k = 1; k < arguments.length; k++ )
						{
							
							if ( typeof arguments[ k ] == "string" )
							{
								
								RectJSUtils.DOMEval( " var $ar" + k + " = '" + arguments[ k ] + "';" );
								
							}
							else if( typeof arguments[ k ] == "object" )
							{
								
								RectJSUtils.DOMEval( " var $ar" + k + " = " + JSON.stringify( arguments[ k ] ) + ";" );
								
							}
							else
							{
								
								RectJSUtils.DOMEval( " var $ar" + k + " = " + arguments[ k ] + ";" );
								
							}
							
							ars[ k - 1 ] = "$ar"+ k;
							
						}
						
						this.mount = function( el, Dom )
						{
							
							if ( typeof Dom != "undefined" && Dom instanceof Document )
							{
								
								window.RectJSDom = Dom;
								
							}
							else
							{
								
								window.RectJSDom = document;
								
							}
							
							if ( RectJSUtils.isHTML( Dom ) )
							{
								
								window.RectJSDom = new DOMParser().parseFromString(Dom, 'text/html');
								
							}
							
							this.el = el;
							
							this.o = RectJSUtils.query( this.el );
							
							window[ 'Plugin_Return' ] = [ ];
							
							this.o.forEach( function( e, n ){
								
								e[ p ] = RectJS.Plugin[ p ];
								
								window[ 'Plugin_Object' ] = e;
							
								RectJSUtils.DOMEval( " window[ 'Plugin_Return' ][ " + n + " ] = window[ 'Plugin_Object' ][ '" + p + "' ]( " + ars.join(", ") + " );" );
							
							});
							
							return window[ 'Plugin_Return' ];
								
						}.bind( this );
						
						return this;
						
					}.bind( this, p );
					
				}
				
			}
			
			return this;
			
		}
		
		this.pluginInit( );
		
		return this;
		
	};
	
	RectJS.Plugin = { };
	
	RectJS.Request = function( )
	{
		
		return {
			
			templateCallback: function( xhr, cb )
			{
		
				var data;
				
				switch( xhr.getResponseHeader( 'Content-Type' ).toLowerCase( ) )
				{
					
					case 'application/json':
					
					case 'application/json; charset=utf-8':
					
						data = JSON.parse( xhr.responseText );
						
						break;
						
					default:
					
						data = xhr.responseText;
				}
				
				cb(data, xhr);
				
			},
			
			buildQueryString: function( data )
			{
				
				if(!data) return null;
				
				
				var qs = [];
				
				for(var key in data)
				{
					
					qs.push( encodeURIComponent( key )+'='+encodeURIComponent( data[key] ) );
					
				}
				
				return ( qs.length ? '?' + qs.join( '&' ) : null );
				
			},
			
			send: function( url, opt )
			{
				
				if(!url) throw 'RectJSRequest: send() invalid parameters';
				
				if( typeof url === 'object' )
				{
					
					opt = url;
					
					url = opt.url;
					
				}
				
				var x;
				
				if( opt.xhr && ( typeof opt.xhr === 'function' ) )
				{
					
					x = opt.xhr();
					
				} 
				else 
				{
					
					x = new XMLHttpRequest();
					
				}
				
				if( typeof opt.contentType === 'undefined' )
				{
					
					opt.contentType = 'application/x-www-form-urlencoded; charset=UTF-8';
					
				}
				
				var method;
				
				var data;
				
				method = opt.method || 'GET';
				
				if( method === 'GET' || method === 'DELETE' )
				{
					
					if( typeof data === 'string' )
					{
						
						url = opt.url + '?' + data;
						
					} 
					else 
					{
						data = this.buildQueryString( opt.data );
						
						url += ( data ? data : '' );
						
					}
					
				} 
				else 
				{
					
					url = opt.url;
					
				}
				
				if( opt.success && typeof opt.success === 'function' )
				{
					
					x.addEventListener( 'load' , ( e ) => { 
					  
						this.templateCallback( e.target, opt.success ); 
						
					});
					
				}
					
				if( opt.error && typeof opt.error === 'function' )
				{
					
					x.addEventListener( 'error' , ( e ) => { 
					
						this.templateCallback( e.target, opt.error ); 
					
					});
					
				}
					
				if( opt.complete && typeof opt.complete === 'function' )
				{
					
					x.addEventListener( 'loadend' , ( e ) => { 
					
						this.templateCallback( e.target, opt.complete ); 
						
					});
					
				}
					
				if( opt.progress && typeof opt.progress === 'function' )
				{
					
					x.addEventListener( 'progress' , ( e ) => { 
					
						this.templateCallback( e.target, opt.progress ); 
						
					});
					
				}
				
				x.open(method, url, true);
						
				if( typeof opt.contentType === 'string' )
				{
					
					x.setRequestHeader( 'Content-Type', opt.contentType );
					
				} 
				
				if( opt.headers && ( typeof opt.headers === 'object' ) )
				{
					
					for(const h in opt.headers)
					{
						
						x.setRequestHeader( h, opt.headers[h] );
						
					}
					
				}
				
				x.send((method === 'GET' || method === 'DELETE')? null : data);
				
				x.success = function( x, callback )
				{
					
					x.addEventListener( 'load' , ( e ) => { 
					
						this.templateCallback( e.target, callback ); 
						
					});
					
					return x;
					
				}.bind( this, x );
				
				x.error = function( x, callback )
				{
					
					x.addEventListener( 'error' , ( e ) => { 
					
						this.templateCallback( e.target, callback ); 
						
					});
					
					return x;
					
				}.bind( this, x );
				
				x.complete = function( x, callback )
				{
					
					x.addEventListener( 'loadend' , ( e ) => { 
					
						this.templateCallback( e.target, callback ); 
						
					});
					
					return x;
					
				}.bind( this, x );
				
				x.progress = function( x, callback )
				{
					
					x.addEventListener( 'progress' , ( e ) => { 
					
						this.templateCallback( e.target, callback ); 
						
					});
					
					return x;
					
				}.bind( this, x );
				
				return x;
				
			},
			
			get: function( url, data, callback, contentType )
			{
				
				if(typeof data === 'function')
				{
					
					callback = data;
					
					data = undefined;
					
				}
				
				if(typeof callback === 'string')
				{
					
					contentType = callback;
					
					callback = undefined;
					
				}
				
				return this.send(url, {
					
					success:callback,
					
					data:data,
					
					method:'GET',
					
					contentType:contentType
					
				});
				
			},
			
			post: function( url, data, callback, contentType )
			{
				
				if(typeof data === 'function')
				{ 
			
					callback = data;
					
					data = undefined;
					
				}
				
				if(typeof callback === 'string')
				{
					
					contentType = callback;
					
					callback = undefined;
					
				}
				
				return this.send(url, {
					
					success:callback,
					
					data:data,
					
					method:'POST',
					
					contentType:contentType
					
				});
				
			},
			
			getJSON: function( url, data, callback )
			{
				
				return this.get( url, data, callback, 'application/json; charset=UTF-8' );
				
			},
			
			postJSON: function( url, data, callback )
			{
				
				return this.post( url, data, callback, 'application/json; charset=UTF-8' );
				
			}
			
		};
		
	};
	
	if ( typeof noGlobal === "undefined" ) 
	{
		
		window.RectJS = RectJS;
		
	}
	
	return RectJS;
	
});