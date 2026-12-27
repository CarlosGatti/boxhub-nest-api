import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutHandoffLinksInput } from './csp-deescalation-request-create-without-handoff-links.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput } from './csp-deescalation-request-create-or-connect-without-handoff-links.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';

@InputType()
export class CspDeescalationRequestCreateNestedOneWithoutHandoffLinksInput {

    @Field(() => CspDeescalationRequestCreateWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutHandoffLinksInput)
    create?: CspDeescalationRequestCreateWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput)
    connectOrCreate?: CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;
}
