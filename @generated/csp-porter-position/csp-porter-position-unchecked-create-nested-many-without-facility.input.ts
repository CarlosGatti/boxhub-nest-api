import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutFacilityInput } from './csp-porter-position-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutFacilityInput } from './csp-porter-position-create-or-connect-without-facility.input';
import { CspPorterPositionCreateManyFacilityInputEnvelope } from './csp-porter-position-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';

@InputType()
export class CspPorterPositionUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspPorterPositionCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutFacilityInput)
    create?: Array<CspPorterPositionCreateWithoutFacilityInput>;

    @Field(() => [CspPorterPositionCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterPositionCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspPorterPositionCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterPositionCreateManyFacilityInputEnvelope)
    createMany?: CspPorterPositionCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;
}
