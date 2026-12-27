import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterWorkCalendarWhereUniqueInput } from './csp-porter-work-calendar-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarUpdateWithoutFacilityInput } from './csp-porter-work-calendar-update-without-facility.input';

@InputType()
export class CspPorterWorkCalendarUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspPorterWorkCalendarWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterWorkCalendarWhereUniqueInput, 'id'>;

    @Field(() => CspPorterWorkCalendarUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateWithoutFacilityInput)
    data!: CspPorterWorkCalendarUpdateWithoutFacilityInput;
}
