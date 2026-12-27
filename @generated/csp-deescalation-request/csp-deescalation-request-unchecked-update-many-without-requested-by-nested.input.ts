import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutRequestedByInput } from './csp-deescalation-request-create-without-requested-by.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutRequestedByInput } from './csp-deescalation-request-create-or-connect-without-requested-by.input';
import { CspDeescalationRequestUpsertWithWhereUniqueWithoutRequestedByInput } from './csp-deescalation-request-upsert-with-where-unique-without-requested-by.input';
import { CspDeescalationRequestCreateManyRequestedByInputEnvelope } from './csp-deescalation-request-create-many-requested-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { CspDeescalationRequestUpdateWithWhereUniqueWithoutRequestedByInput } from './csp-deescalation-request-update-with-where-unique-without-requested-by.input';
import { CspDeescalationRequestUpdateManyWithWhereWithoutRequestedByInput } from './csp-deescalation-request-update-many-with-where-without-requested-by.input';
import { CspDeescalationRequestScalarWhereInput } from './csp-deescalation-request-scalar-where.input';

@InputType()
export class CspDeescalationRequestUncheckedUpdateManyWithoutRequestedByNestedInput {

    @Field(() => [CspDeescalationRequestCreateWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutRequestedByInput)
    create?: Array<CspDeescalationRequestCreateWithoutRequestedByInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutRequestedByInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutRequestedByInput>;

    @Field(() => [CspDeescalationRequestUpsertWithWhereUniqueWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpsertWithWhereUniqueWithoutRequestedByInput)
    upsert?: Array<CspDeescalationRequestUpsertWithWhereUniqueWithoutRequestedByInput>;

    @Field(() => CspDeescalationRequestCreateManyRequestedByInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyRequestedByInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyRequestedByInputEnvelope;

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

    @Field(() => [CspDeescalationRequestUpdateWithWhereUniqueWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateWithWhereUniqueWithoutRequestedByInput)
    update?: Array<CspDeescalationRequestUpdateWithWhereUniqueWithoutRequestedByInput>;

    @Field(() => [CspDeescalationRequestUpdateManyWithWhereWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateManyWithWhereWithoutRequestedByInput)
    updateMany?: Array<CspDeescalationRequestUpdateManyWithWhereWithoutRequestedByInput>;

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    @Type(() => CspDeescalationRequestScalarWhereInput)
    deleteMany?: Array<CspDeescalationRequestScalarWhereInput>;
}
