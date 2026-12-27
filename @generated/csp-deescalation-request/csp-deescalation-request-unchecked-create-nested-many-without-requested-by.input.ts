import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutRequestedByInput } from './csp-deescalation-request-create-without-requested-by.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutRequestedByInput } from './csp-deescalation-request-create-or-connect-without-requested-by.input';
import { CspDeescalationRequestCreateManyRequestedByInputEnvelope } from './csp-deescalation-request-create-many-requested-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@InputType()
export class CspDeescalationRequestUncheckedCreateNestedManyWithoutRequestedByInput {

    @Field(() => [CspDeescalationRequestCreateWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutRequestedByInput)
    create?: Array<CspDeescalationRequestCreateWithoutRequestedByInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutRequestedByInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutRequestedByInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutRequestedByInput>;

    @Field(() => CspDeescalationRequestCreateManyRequestedByInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyRequestedByInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyRequestedByInputEnvelope;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;
}
