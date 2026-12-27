import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutFacilityInput } from './csp-deescalation-request-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutFacilityInput } from './csp-deescalation-request-create-or-connect-without-facility.input';
import { CspDeescalationRequestUpsertWithWhereUniqueWithoutFacilityInput } from './csp-deescalation-request-upsert-with-where-unique-without-facility.input';
import { CspDeescalationRequestCreateManyFacilityInputEnvelope } from './csp-deescalation-request-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { CspDeescalationRequestUpdateWithWhereUniqueWithoutFacilityInput } from './csp-deescalation-request-update-with-where-unique-without-facility.input';
import { CspDeescalationRequestUpdateManyWithWhereWithoutFacilityInput } from './csp-deescalation-request-update-many-with-where-without-facility.input';
import { CspDeescalationRequestScalarWhereInput } from './csp-deescalation-request-scalar-where.input';

@InputType()
export class CspDeescalationRequestUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspDeescalationRequestCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutFacilityInput)
    create?: Array<CspDeescalationRequestCreateWithoutFacilityInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspDeescalationRequestUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspDeescalationRequestUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspDeescalationRequestCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyFacilityInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyFacilityInputEnvelope;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;

    @Field(() => [CspDeescalationRequestUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspDeescalationRequestUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspDeescalationRequestUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspDeescalationRequestUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    @Type(() => CspDeescalationRequestScalarWhereInput)
    deleteMany?: Array<CspDeescalationRequestScalarWhereInput>;
}
