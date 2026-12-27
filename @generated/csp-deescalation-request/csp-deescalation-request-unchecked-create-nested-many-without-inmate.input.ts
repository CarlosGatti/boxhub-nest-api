import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutInmateInput } from './csp-deescalation-request-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutInmateInput } from './csp-deescalation-request-create-or-connect-without-inmate.input';
import { CspDeescalationRequestCreateManyInmateInputEnvelope } from './csp-deescalation-request-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@InputType()
export class CspDeescalationRequestUncheckedCreateNestedManyWithoutInmateInput {

    @Field(() => [CspDeescalationRequestCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutInmateInput)
    create?: Array<CspDeescalationRequestCreateWithoutInmateInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutInmateInput>;

    @Field(() => CspDeescalationRequestCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyInmateInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyInmateInputEnvelope;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;
}
