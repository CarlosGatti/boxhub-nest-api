import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from './csp-porter-calendar-exception-type.enum';

@InputType()
export class EnumCspPorterCalendarExceptionTypeFieldUpdateOperationsInput {

    @Field(() => CspPorterCalendarExceptionType, {nullable:true})
    set?: keyof typeof CspPorterCalendarExceptionType;
}
