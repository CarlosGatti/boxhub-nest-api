import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutRequestedByInput } from './csp-deescalation-request-create-without-requested-by.input';

@InputType()
export class CspDeescalationRequestCreateOrConnectWithoutRequestedByInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateWithoutRequestedByInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutRequestedByInput)
    create!: CspDeescalationRequestCreateWithoutRequestedByInput;
}
