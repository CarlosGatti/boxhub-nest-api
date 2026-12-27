import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffUpdateWithoutFacilityInput } from './csp-shift-handoff-update-without-facility.input';

@InputType()
export class CspShiftHandoffUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => CspShiftHandoffUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateWithoutFacilityInput)
    data!: CspShiftHandoffUpdateWithoutFacilityInput;
}
