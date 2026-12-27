import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspPorterWorkCalendarArgs {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;
}
