import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspPorterCalendarExceptionCreateNestedManyWithoutCalendarInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-create-nested-many-without-calendar.input';

@InputType()
export class CspPorterWorkCalendarCreateWithoutFacilityInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    configuredWorkdays!: any;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspPorterCalendarExceptionCreateNestedManyWithoutCalendarInput, {nullable:true})
    exceptions?: CspPorterCalendarExceptionCreateNestedManyWithoutCalendarInput;
}
