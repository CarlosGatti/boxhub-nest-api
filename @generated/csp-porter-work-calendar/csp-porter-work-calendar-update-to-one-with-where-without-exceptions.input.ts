import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarUpdateWithoutExceptionsInput } from './csp-porter-work-calendar-update-without-exceptions.input';

@InputType()
export class CspPorterWorkCalendarUpdateToOneWithWhereWithoutExceptionsInput {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;

    @Field(() => CspPorterWorkCalendarUpdateWithoutExceptionsInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateWithoutExceptionsInput)
    data!: CspPorterWorkCalendarUpdateWithoutExceptionsInput;
}
