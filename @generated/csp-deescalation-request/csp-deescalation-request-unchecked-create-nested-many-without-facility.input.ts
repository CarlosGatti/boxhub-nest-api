import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutFacilityInput } from './csp-deescalation-request-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutFacilityInput } from './csp-deescalation-request-create-or-connect-without-facility.input';
import { CspDeescalationRequestCreateManyFacilityInputEnvelope } from './csp-deescalation-request-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@InputType()
export class CspDeescalationRequestUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspDeescalationRequestCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutFacilityInput)
    create?: Array<CspDeescalationRequestCreateWithoutFacilityInput>;

    @Field(() => [CspDeescalationRequestCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspDeescalationRequestCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspDeescalationRequestCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestCreateManyFacilityInputEnvelope)
    createMany?: CspDeescalationRequestCreateManyFacilityInputEnvelope;

    @Field(() => [CspDeescalationRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>>;
}
