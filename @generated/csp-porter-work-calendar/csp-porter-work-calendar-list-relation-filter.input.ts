import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';

@InputType()
export class CspPorterWorkCalendarListRelationFilter {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    every?: CspPorterWorkCalendarWhereInput;

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    some?: CspPorterWorkCalendarWhereInput;

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    none?: CspPorterWorkCalendarWhereInput;
}
