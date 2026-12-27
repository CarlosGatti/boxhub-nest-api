import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateWithoutFacilityInput } from './csp-shift-handoff-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateOrConnectWithoutFacilityInput } from './csp-shift-handoff-create-or-connect-without-facility.input';
import { CspShiftHandoffCreateManyFacilityInputEnvelope } from './csp-shift-handoff-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';

@InputType()
export class CspShiftHandoffUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspShiftHandoffCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateWithoutFacilityInput)
    create?: Array<CspShiftHandoffCreateWithoutFacilityInput>;

    @Field(() => [CspShiftHandoffCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspShiftHandoffCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspShiftHandoffCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffCreateManyFacilityInputEnvelope)
    createMany?: CspShiftHandoffCreateManyFacilityInputEnvelope;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;
}
