import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from '../prisma/csp-inmate-temporary-status-kind.enum';
import { CspInmate } from '../csp-inmate/csp-inmate.model';

@ObjectType()
export class CspInmateTemporaryStatus {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspInmateTemporaryStatusKind, {nullable:false})
    statusKind!: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => Date, {nullable:false})
    effectiveAt!: Date;

    @Field(() => Date, {nullable:true})
    endedAt!: Date | null;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspInmate, {nullable:false})
    inmate?: CspInmate;
}
