import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateWithoutExceptionsInput } from './csp-porter-work-calendar-create-without-exceptions.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateOrConnectWithoutExceptionsInput } from './csp-porter-work-calendar-create-or-connect-without-exceptions.input';
import { CspPorterWorkCalendarUpsertWithoutExceptionsInput } from './csp-porter-work-calendar-upsert-without-exceptions.input';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { CspPorterWorkCalendarUpdateToOneWithWhereWithoutExceptionsInput } from './csp-porter-work-calendar-update-to-one-with-where-without-exceptions.input';

@InputType()
export class CspPorterWorkCalendarUpdateOneRequiredWithoutExceptionsNestedInput {

    @Field(() => CspPorterWorkCalendarCreateWithoutExceptionsInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateWithoutExceptionsInput)
    create?: CspPorterWorkCalendarCreateWithoutExceptionsInput;

    @Field(() => CspPorterWorkCalendarCreateOrConnectWithoutExceptionsInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarCreateOrConnectWithoutExceptionsInput)
    connectOrCreate?: CspPorterWorkCalendarCreateOrConnectWithoutExceptionsInput;

    @Field(() => CspPorterWorkCalendarUpsertWithoutExceptionsInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarUpsertWithoutExceptionsInput)
    upsert?: CspPorterWorkCalendarUpsertWithoutExceptionsInput;

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarUpdateToOneWithWhereWithoutExceptionsInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarUpdateToOneWithWhereWithoutExceptionsInput)
    update?: CspPorterWorkCalendarUpdateToOneWithWhereWithoutExceptionsInput;
}
