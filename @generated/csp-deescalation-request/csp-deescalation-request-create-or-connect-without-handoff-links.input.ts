import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateWithoutHandoffLinksInput } from './csp-deescalation-request-create-without-handoff-links.input';

@InputType()
export class CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateWithoutHandoffLinksInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateWithoutHandoffLinksInput)
    create!: CspDeescalationRequestCreateWithoutHandoffLinksInput;
}
