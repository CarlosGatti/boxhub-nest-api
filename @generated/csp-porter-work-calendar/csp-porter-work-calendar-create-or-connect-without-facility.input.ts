import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarCreateWithoutFacilityInput } from './csp-porter-work-calendar-create-without-facility.input';

@InputType()
export class CspPorterWorkCalendarCreateOrConnectWithoutFacilityInput {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateWithoutFacilityInput)
    create!: CspPorterWorkCalendarCreateWithoutFacilityInput;
}
