import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateWithoutFacilityInput } from './csp-shift-handoff-create-without-facility.input';

@InputType()
export class CspShiftHandoffCreateOrConnectWithoutFacilityInput {

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => CspShiftHandoffCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspShiftHandoffCreateWithoutFacilityInput)
    create!: CspShiftHandoffCreateWithoutFacilityInput;
}
