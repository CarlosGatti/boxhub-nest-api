import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarUpdateWithoutExceptionsInput } from './csp-porter-work-calendar-update-without-exceptions.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateWithoutExceptionsInput } from './csp-porter-work-calendar-create-without-exceptions.input';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';

@InputType()
export class CspPorterWorkCalendarUpsertWithoutExceptionsInput {

    @Field(() => CspPorterWorkCalendarUpdateWithoutExceptionsInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateWithoutExceptionsInput)
    update!: CspPorterWorkCalendarUpdateWithoutExceptionsInput;

    @Field(() => CspPorterWorkCalendarCreateWithoutExceptionsInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateWithoutExceptionsInput)
    create!: CspPorterWorkCalendarCreateWithoutExceptionsInput;

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;
}
