import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateWithoutExceptionsInput } from './csp-porter-work-calendar-create-without-exceptions.input';

@InputType()
export class CspPorterWorkCalendarCreateOrConnectWithoutExceptionsInput {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarCreateWithoutExceptionsInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateWithoutExceptionsInput)
    create!: CspPorterWorkCalendarCreateWithoutExceptionsInput;
}
