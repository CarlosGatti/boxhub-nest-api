import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestCreateWithoutHandoffLinksInput } from './csp-deescalation-request-create-without-handoff-links.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput } from './csp-deescalation-request-create-or-connect-without-handoff-links.input';
import { CspDeescalationRequestUpsertWithoutHandoffLinksInput } from './csp-deescalation-request-upsert-without-handoff-links.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { CspDeescalationRequestUpdateToOneWithWhereWithoutHandoffLinksInput } from './csp-deescalation-request-update-to-one-with-where-without-handoff-links.input';

@InputType()
export class CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput {

    @Field(() => CspDeescalationRequestCreateWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateWithoutHandoffLinksInput)
    create?: CspDeescalationRequestCreateWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput)
    connectOrCreate?: CspDeescalationRequestCreateOrConnectWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestUpsertWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestUpsertWithoutHandoffLinksInput)
    upsert?: CspDeescalationRequestUpsertWithoutHandoffLinksInput;

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:true})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    connect?: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestUpdateToOneWithWhereWithoutHandoffLinksInput, {nullable:true})
    @Type(() => CspDeescalationRequestUpdateToOneWithWhereWithoutHandoffLinksInput)
    update?: CspDeescalationRequestUpdateToOneWithWhereWithoutHandoffLinksInput;
}
