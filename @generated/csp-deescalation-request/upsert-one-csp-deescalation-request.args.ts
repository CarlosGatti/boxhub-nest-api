import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestWhereUniqueInput } from './csp-deescalation-request-where-unique.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestCreateInput } from './csp-deescalation-request-create.input';
import { CspDeescalationRequestUpdateInput } from './csp-deescalation-request-update.input';

@ArgsType()
export class UpsertOneCspDeescalationRequestArgs {

    @Field(() => CspDeescalationRequestWhereUniqueInput, {nullable:false})
    @Type(() => CspDeescalationRequestWhereUniqueInput)
    where!: Prisma.AtLeast<CspDeescalationRequestWhereUniqueInput, 'id' | 'facilityId_publicId'>;

    @Field(() => CspDeescalationRequestCreateInput, {nullable:false})
    @Type(() => CspDeescalationRequestCreateInput)
    create!: CspDeescalationRequestCreateInput;

    @Field(() => CspDeescalationRequestUpdateInput, {nullable:false})
    @Type(() => CspDeescalationRequestUpdateInput)
    update!: CspDeescalationRequestUpdateInput;
}
