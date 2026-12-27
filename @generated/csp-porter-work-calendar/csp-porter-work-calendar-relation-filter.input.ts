import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';

@InputType()
export class CspPorterWorkCalendarRelationFilter {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    is?: CspPorterWorkCalendarWhereInput;

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    isNot?: CspPorterWorkCalendarWhereInput;
}
