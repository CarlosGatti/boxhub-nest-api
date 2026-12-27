import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutFacilityInput } from './csp-inmate-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutFacilityInput } from './csp-inmate-create-or-connect-without-facility.input';
import { CspInmateCreateManyFacilityInputEnvelope } from './csp-inmate-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@InputType()
export class CspInmateUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspInmateCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateCreateWithoutFacilityInput)
    create?: Array<CspInmateCreateWithoutFacilityInput>;

    @Field(() => [CspInmateCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspInmateCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspInmateCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspInmateCreateManyFacilityInputEnvelope)
    createMany?: CspInmateCreateManyFacilityInputEnvelope;

    @Field(() => [CspInmateWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>>;
}
