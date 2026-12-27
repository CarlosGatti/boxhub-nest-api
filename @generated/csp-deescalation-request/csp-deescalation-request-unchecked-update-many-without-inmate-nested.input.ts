import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutInmateInput } from './csp-deescalation-request-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutInmateInput } from './csp-deescalation-request-create-or-connect-without-inmate.input';
import { CspDeescalationRequestUpsertWithWhereUniqueWithoutInmateInput } from './csp-deescalation-request-upsert-with-where-unique-without-inmate.input';
import { CspDeescalationRequestCreateManyInmateInputEnvelope } from './csp-deescalation-request-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { CspDeescalationRequestUpdateWithWhereUniqueWithoutInmateInput } from './csp-deescalation-request-update-with-where-unique-without-inmate.input';
import { CspDeescalationRequestUpdateManyWithWhereWithoutInmateInput } from './csp-deescalation-request-update-many-with-where-without-inmate.input';
import { CspDeescalationRequestScalarWhereInput } from './csp-deescalation-request-scalar-where.input';

@InputType()
export class CspDeescalationRequestUncheckedUpdateManyWithoutInmateNestedInput {

    @Field(() => [CspDeescalationRequestCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutInmateInput)
    create?: Array<CspDeescalationRequestCreateWithoutInmateInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutInmateInput>;

    @Field(() => [CspDeescalationRequestUpsertWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpsertWithWhereUniqueWithoutInmateInput)
    upsert?: Array<CspDeescalationRequestUpsertWithWhereUniqueWithoutInmateInput>;

    @Field(() => CspDeescalationRequestCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyInmateInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyInmateInputEnvelope;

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

    @Field(() => [CspDeescalationRequestUpdateWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateWithWhereUniqueWithoutInmateInput)
    update?: Array<CspDeescalationRequestUpdateWithWhereUniqueWithoutInmateInput>;

    @Field(() => [CspDeescalationRequestUpdateManyWithWhereWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestUpdateManyWithWhereWithoutInmateInput)
    updateMany?: Array<CspDeescalationRequestUpdateManyWithWhereWithoutInmateInput>;

    @Field(() => [CspDeescalationRequestScalarWhereInput], {nullable:true})
    @Type(() => CspDeescalationRequestScalarWhereInput)
    deleteMany?: Array<CspDeescalationRequestScalarWhereInput>;
}
