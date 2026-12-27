import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutInmateInput } from './csp-deescalation-request-create-without-inmate.input';

@InputType()
export class CspDeescalationRequestCreateOrConnectWithoutInmateInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutInmateInput)
    create!: CspDeescalationRequestCreateWithoutInmateInput;
}
