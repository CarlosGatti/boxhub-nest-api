import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarUpdateWithoutFacilityInput } from './csp-porter-work-calendar-update-without-facility.input';
import { CspPorterWorkCalendarCreateWithoutFacilityInput } from './csp-porter-work-calendar-create-without-facility.input';

@InputType()
export class CspPorterWorkCalendarUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateWithoutFacilityInput)
    update!: CspPorterWorkCalendarUpdateWithoutFacilityInput;

    @Field(() => CspPorterWorkCalendarCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateWithoutFacilityInput)
    create!: CspPorterWorkCalendarCreateWithoutFacilityInput;
}
