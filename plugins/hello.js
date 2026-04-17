RectJS.Plugin.Hello = function( params, callback )
{
	
	if ( typeof callback == "function" )
	{
		
		this.callback = callback;
	
		this.callback( );
	
	}
	
	return 5;
	
};